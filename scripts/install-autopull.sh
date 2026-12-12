#!/usr/bin/env bash
# =============================================================================
# install-autopull.sh — 安装 systemd 服务：开机自启 + 定时检测 GitHub 更新
#
#   sudo ./scripts/install-autopull.sh              # 安装 / 更新
#   sudo ./scripts/install-autopull.sh --uninstall  # 卸载
#
# 安装内容：
#   /etc/systemd/system/deltarag-autopull.service  （oneshot，跑 autopull.sh --once）
#   /etc/systemd/system/deltarag-autopull.timer    （开机 45 秒后首跑，之后每分钟一轮）
#
# 可用环境变量覆盖：REPO_DIR（默认脚本上级目录）、BRANCH（默认 main）、
#                   INTERVAL（默认 60 秒）、LOG_FILE（默认 /var/log/deltarag-autopull.log）
# =============================================================================
set -euo pipefail

UNIT_NAME="deltarag-autopull"
SERVICE_FILE="/etc/systemd/system/${UNIT_NAME}.service"
TIMER_FILE="/etc/systemd/system/${UNIT_NAME}.timer"

_target="${BASH_SOURCE[0]}"
while [ -L "$_target" ]; do
    _dir="$(cd -P "$(dirname "$_target")" && pwd)"
    _target="$(readlink "$_target")"
    [[ "$_target" != /* ]] && _target="$_dir/$_target"
done
SCRIPT_DIR="$(cd -P "$(dirname "$_target")" && pwd)"

REPO_DIR="${REPO_DIR:-$(cd -P "$SCRIPT_DIR/.." && pwd)}"
BRANCH="${BRANCH:-main}"
INTERVAL="${INTERVAL:-60}"
LOG_FILE="${LOG_FILE:-/var/log/${UNIT_NAME}.log}"

[ "$(id -u)" -eq 0 ] || { echo "需要 root：sudo $0" >&2; exit 1; }

if [ "${1:-}" = "--uninstall" ]; then
    systemctl disable --now "${UNIT_NAME}.timer" 2>/dev/null || true
    systemctl stop "${UNIT_NAME}.service" 2>/dev/null || true
    rm -f "$SERVICE_FILE" "$TIMER_FILE"
    systemctl daemon-reload
    echo "已卸载 ${UNIT_NAME}.service / .timer（仓库和日志保留）"
    exit 0
fi

[ -d "$REPO_DIR/.git" ] || { echo "$REPO_DIR 不是 git 仓库" >&2; exit 1; }
[ -x "$REPO_DIR/scripts/autopull.sh" ] || { echo "缺少可执行的 scripts/autopull.sh" >&2; exit 1; }

cat >"$SERVICE_FILE" <<EOF
[Unit]
Description=DeltaRAG website auto-pull (git fetch + fast-forward)
Documentation=file://${REPO_DIR}/scripts/autopull.sh
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
WorkingDirectory=${REPO_DIR}
Environment=REPO_DIR=${REPO_DIR}
Environment=REMOTE=origin
Environment=BRANCH=${BRANCH}
Environment=LOG_FILE=${LOG_FILE}
ExecStart=${REPO_DIR}/scripts/autopull.sh --once
TimeoutStartSec=180
Nice=10
IOSchedulingClass=best-effort
IOSchedulingPriority=7
EOF

cat >"$TIMER_FILE" <<EOF
[Unit]
Description=Check DeltaRAG website repo every ${INTERVAL}s

[Timer]
OnBootSec=45s
OnUnitInactiveSec=${INTERVAL}s
AccuracySec=10s
Unit=${UNIT_NAME}.service

[Install]
WantedBy=timers.target
EOF

chmod 755 "$REPO_DIR/scripts/autopull.sh"
systemctl daemon-reload
systemctl enable --now "${UNIT_NAME}.timer"
systemctl start "${UNIT_NAME}.service" || true

sleep 2
echo "--- 服务状态 ---"
systemctl is-enabled "${UNIT_NAME}.timer" | sed 's/^/timer 开机自启: /'
systemctl is-active "${UNIT_NAME}.timer"  | sed 's/^/timer 运行中  : /'
systemctl list-timers "${UNIT_NAME}.timer" --no-pager | sed -n '1,2p'
echo "--- 最近日志（${LOG_FILE}） ---"
tail -n 6 "$LOG_FILE" 2>/dev/null || echo "（暂无日志，下一轮生成）"
