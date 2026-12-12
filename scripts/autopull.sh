#!/usr/bin/env bash
# =============================================================================
# autopull.sh — 让网站工作副本始终跟随 GitHub 上的分支
#
# 开机自启与定时检测由 scripts/install-autopull.sh 安装的 systemd timer 驱动，
# 也可以手工执行：
#
#   ./scripts/autopull.sh              # 循环模式（前台常驻，默认 60 秒一轮）
#   ./scripts/autopull.sh --once       # 只检测一次（timer / cron 调这个）
#   ./scripts/autopull.sh --dry-run    # 只报告差异，不改动工作区
#   ./scripts/autopull.sh --interval 300 --once
#   ./scripts/autopull.sh --help
#
# 行为约定（刻意保守，任何一步都不会丢本地改动）：
#   1. fetch 之后本地与远端一致 → 什么都不做；
#   2. 本地落后且可快进 → git pull --ff-only；
#   3. 本地有分叉提交、且工作区干净 → git merge --no-edit origin/main，
#      一旦冲突立即 merge --abort 回到原状态并记录错误；
#   4. 工作区有未提交改动 → 跳过本轮，只记日志（不 stash、不 checkout、不 reset）。
#
# 环境变量（括号内为默认值）：
#   REPO_DIR   (/脚本上级目录)          仓库路径
#   REMOTE     (origin)                 远端名
#   BRANCH     (main)                   跟踪的分支
#   INTERVAL   (60)                     循环模式间隔秒数；<=0 等价于只跑一次
#   LOG_FILE   (/var/log/deltarag-autopull.log，非 root 时落 $TMPDIR)
#   POST_PULL  (空)                     拉取成功后执行的命令，如 "nginx -s reload"
#   LOCK_FILE  (/tmp/deltarag-autopull.lock)
# =============================================================================
set -euo pipefail

ONCE=0
DRY_RUN=0
INTERVAL="${INTERVAL:-60}"
REMOTE="${REMOTE:-origin}"
BRANCH="${BRANCH:-main}"

# --- 解析脚本真实路径（兼容软链接） -----------------------------------------
_target="${BASH_SOURCE[0]}"
while [ -L "$_target" ]; do
    _dir="$(cd -P "$(dirname "$_target")" && pwd)"
    _target="$(readlink "$_target")"
    [[ "$_target" != /* ]] && _target="$_dir/$_target"
done
SCRIPT_DIR="$(cd -P "$(dirname "$_target")" && pwd)"

REPO_DIR="${REPO_DIR:-$(cd -P "$SCRIPT_DIR/.." && pwd)}"
LOCK_FILE="${LOCK_FILE:-/tmp/deltarag-autopull.lock}"

if [ -z "${LOG_FILE:-}" ]; then
    if [ "$(id -u)" -eq 0 ]; then
        LOG_FILE="/var/log/deltarag-autopull.log"
    else
        LOG_FILE="${TMPDIR:-/tmp}/deltarag-autopull.log"
    fi
fi

usage() {
    sed -n '2,30p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
    exit 0
}

while [ $# -gt 0 ]; do
    case "$1" in
        --once)      ONCE=1 ;;
        --dry-run)   DRY_RUN=1; ONCE=1 ;;   # 预演默认只跑一次，--loop 可覆盖
        --loop)      ONCE=0 ;;
        --interval)  shift; INTERVAL="${1:?--interval 需要一个秒数}" ;;
        -h|--help)   usage ;;
        *)           echo "未知参数：${1}（--help 查看用法）" >&2; exit 2 ;;
    esac
    shift
done

case "$INTERVAL" in
    ''|*[!0-9]*) echo "INTERVAL 必须是整数秒：$INTERVAL" >&2; exit 2 ;;
esac

# --- 日志 ---------------------------------------------------------------------
log() {
    local line
    line="$(date '+%Y-%m-%d %H:%M:%S') [$1] ${*:2}"
    mkdir -p "$(dirname "$LOG_FILE")" 2>/dev/null || true
    printf '%s\n' "$line" >>"$LOG_FILE"
    # 手工执行时同时输出到终端（systemd 下 stdout 不是 tty，只写文件）
    [ -t 1 ] && printf '%s\n' "$line"
    return 0
}

gitc() {
    # safe.directory 让脚本在仓库属主变化时（比如宝塔 chown 成 www）仍可运行
    git -c safe.directory="$REPO_DIR" -c core.quotepath=false "$@"
}

# fetch 带超时；macOS 自带的 bash 环境可能没有 timeout（coreutils 才有），退化即可
fetch_remote() {
    if command -v timeout >/dev/null 2>&1; then
        timeout 120 git -c safe.directory="$REPO_DIR" fetch --prune --quiet "$REMOTE" "$BRANCH"
    else
        git -c safe.directory="$REPO_DIR" fetch --prune --quiet "$REMOTE" "$BRANCH"
    fi
}

# 仓库里的 deploy/nginx/ 变更后需要 reload 才生效；测试不通过就不 reload
reload_nginx() {
    local bin=""
    if [ -x /www/server/nginx/sbin/nginx ]; then
        bin="/www/server/nginx/sbin/nginx"
    elif command -v nginx >/dev/null 2>&1; then
        bin="$(command -v nginx)"
    fi

    if [ -z "$bin" ]; then
        log WARN "没找到 nginx，跳过 reload（本地开发环境正常）"
        return 0
    fi

    if "$bin" -t >>"$LOG_FILE" 2>&1; then
        if "$bin" -s reload >>"$LOG_FILE" 2>&1; then
            log OK "deploy/nginx/ 有变更，已 reload（${bin}）"
            return 0
        fi
        log WARN "nginx -s reload 失败"
        return 1
    fi

    log ERROR "nginx -t 未通过，保留旧配置不 reload，请检查 deploy/nginx/"
    return 1
}

# --- 单轮同步 -----------------------------------------------------------------
sync_once() {
    cd "$REPO_DIR" || { log ERROR "进不去 $REPO_DIR"; return 2; }

    if [ ! -d .git ]; then
        log ERROR "$REPO_DIR 不是 git 仓库"
        return 2
    fi

    local branch_now
    branch_now="$(gitc rev-parse --abbrev-ref HEAD 2>/dev/null || echo unknown)"
    if [ "$branch_now" != "$BRANCH" ]; then
        log SKIP "当前分支是 ${branch_now}，期望 ${BRANCH}，本轮不动手"
        return 0
    fi

    # 1) 取远端最新引用
    if ! fetch_remote 2>>"$LOG_FILE"; then
        log ERROR "fetch $REMOTE/$BRANCH 失败（网络或认证问题），下轮重试"
        return 1
    fi

    local local_head remote_head
    local_head="$(gitc rev-parse HEAD)"
    remote_head="$(gitc rev-parse "$REMOTE/$BRANCH")"

    if [ "$local_head" = "$remote_head" ]; then
        log OK "已是最新 ${local_head:0:10}"
        return 0
    fi

    # 2) 工作区必须干净，否则宁可不动
    if [ -n "$(gitc status --porcelain --untracked-files=no)" ]; then
        log SKIP "本地有未提交改动，跳过本轮（远端已到 ${remote_head:0:10}）"
        return 0
    fi

    local mode="fast-forward"
    if ! gitc merge-base --is-ancestor HEAD "$REMOTE/$BRANCH"; then
        mode="merge"
    fi

    if [ "$DRY_RUN" -eq 1 ]; then
        log DRYRUN "可用更新 ${local_head:0:10} -> ${remote_head:0:10}（方式：${mode}）"
        gitc log --oneline "HEAD..$REMOTE/$BRANCH" | sed 's/^/    /' >>"$LOG_FILE"
        return 0
    fi

    log UPDATE "${local_head:0:10} -> ${remote_head:0:10}（方式：${mode}）"

    if [ "$mode" = "fast-forward" ]; then
        if ! gitc merge --ff-only --quiet "$REMOTE/$BRANCH" 2>>"$LOG_FILE"; then
            log ERROR "快进失败，工作区保持原状"
            return 1
        fi
    else
        if ! gitc merge --no-edit --quiet "$REMOTE/$BRANCH" >>"$LOG_FILE" 2>&1; then
            gitc merge --abort 2>/dev/null || true
            log ERROR "合并 $REMOTE/$BRANCH 冲突，已 merge --abort 回滚，需人工处理"
            return 1
        fi
    fi

    local changed count
    changed="$(gitc diff --name-only "$local_head" HEAD || true)"
    count="$(printf '%s\n' "$changed" | grep -c '[^[:space:]]' || true)"
    printf '%s\n' "$changed" >>"$LOG_FILE"
    log OK "已更新到 $(gitc rev-parse --short HEAD)，本次变更文件：${count} 个"

    # deploy/nginx/ 动了就必须 reload，否则规则不生效
    if printf '%s\n' "$changed" | grep -q '^deploy/nginx/'; then
        reload_nginx || true
    fi

    if [ ! -f index.html ]; then
        log WARN "更新后 index.html 不见了，请检查仓库结构"
    fi

    # 3) 可选钩子（比如需要 reload 场景）
    if [ -n "${POST_PULL:-}" ]; then
        if sh -c "$POST_PULL" >>"$LOG_FILE" 2>&1; then
            log OK "POST_PULL 已执行：$POST_PULL"
        else
            log WARN "POST_PULL 执行失败：$POST_PULL"
        fi
    fi

    return 0
}

# --- 并发保护（macOS 无 flock 时退化为不加锁） --------------------------------
if command -v flock >/dev/null 2>&1; then
    exec 9>"$LOCK_FILE"
    if ! flock -n 9; then
        log SKIP "上一轮还没结束，跳过"
        exit 0
    fi
fi

log INFO "启动：repo=$REPO_DIR remote=$REMOTE/$BRANCH 模式=$([ "$ONCE" -eq 1 ] && echo once || echo "loop/${INTERVAL}s")$([ "$DRY_RUN" -eq 1 ] && echo ' dry-run' || true)"

# --- 主循环 -------------------------------------------------------------------
while :; do
    sync_once || true
    if [ "$ONCE" -eq 1 ] || [ "$INTERVAL" -le 0 ] 2>/dev/null; then
        break
    fi
    sleep "$INTERVAL"
done
