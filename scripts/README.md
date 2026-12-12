# 自动同步（autopull）

让线上的网站目录自动跟随 GitHub 上的 `main`：服务器开机后自动启动，之后每分钟检查一次，
有新提交就拉下来合并，静态文件即时生效（不需要重启 nginx）。

## 用法

```bash
./scripts/autopull.sh              # 循环模式（前台常驻，默认 60 秒一轮）
./scripts/autopull.sh --once       # 只检查一次（systemd timer 调用的就是这个）
./scripts/autopull.sh --dry-run    # 只报告差异，不改工作区
./scripts/autopull.sh --interval 300 --once
```

常用环境变量：`REPO_DIR`（仓库路径）、`BRANCH`（默认 `main`）、`LOG_FILE`、
`POST_PULL`（拉取成功后执行的命令，例如 `nginx -s reload`）。

## 安装为开机自启服务

```bash
sudo ./scripts/install-autopull.sh              # 安装或更新
sudo ./scripts/install-autopull.sh --uninstall  # 卸载
```

装好之后：

```bash
systemctl list-timers deltarag-autopull.timer   # 下次触发时间
systemctl status deltarag-autopull.service      # 最近一次执行结果
tail -f /var/log/deltarag-autopull.log          # 同步日志
```

开机 45 秒后首跑，之后每 60 秒一轮；`INTERVAL=120 sudo ./scripts/install-autopull.sh`
可以改间隔。

## 行为与安全边界

| 情况 | 动作 |
| --- | --- |
| 本地与远端一致 | 什么都不做 |
| 本地落后、可快进 | `git pull --ff-only` |
| 本地有分叉提交、工作区干净 | `git merge --no-edit origin/main`，冲突则 `merge --abort` 回滚 |
| 工作区有未提交改动 | 跳过本轮，只记日志 |
| 当前分支不是 `main` | 跳过本轮 |
| 变更里含 `deploy/nginx/` | 先 `nginx -t`，通过才 `nginx -s reload`；不通过则保留旧配置 |

脚本**从不执行** `reset --hard`、`checkout --force`、`stash drop`，也不会覆盖本地未提交的改动。
宝塔面板生成的 `.htaccess`、`.user.ini`、`404.html`、`502.html` 已在 `.gitignore` 中，不会污染仓库。

## 自检

```bash
sudo systemctl start deltarag-autopull.service        # 立刻跑一轮，不用等定时器
git -C /www/wwwroot/deltarag.org log --oneline -1     # 和 GitHub 上 main 的顶端对比
git -C /www/wwwroot/deltarag.org status -sb           # 应为 "## main...origin/main"，无改动
```

## 排错

- `fetch 失败`：服务器到 GitHub 的网络或凭据问题。仓库是公开的走 HTTPS 即可；
  私有仓库需要配置 deploy key 或 `~/.git-credentials`。
- `本地有未提交改动，跳过本轮`：进目录看 `git status`，处理完下一轮自动继续。
- `合并冲突，已 merge --abort 回滚`：说明服务器上有人提了和远端冲突的提交，
  需要人工 `git pull --rebase` 处理一次。
