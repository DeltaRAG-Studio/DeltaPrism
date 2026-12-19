# 本地与自托管

使用 Docker Compose、Node.js 22 的最新补丁版及 pnpm 12。先安装依赖，再复制环境模板。已有配置请保留。

```sh
pnpm install --frozen-lockfile
cp .env.example .env
```

为 PostgreSQL 密码和 Payload 密钥分别运行一次 `openssl rand -hex 32`。更新 `.env` 中的 `POSTGRES_PASSWORD`、`DATABASE_URL` 和 `PAYLOAD_SECRET`。本机连接串里的密码要与数据库密码一致。设置 `NEXT_PUBLIC_SERVER_URL` 为浏览器实际使用的站点地址。

## 新实例初始化

```sh
docker compose up -d --wait postgres
pnpm seed
docker compose up -d --build web
docker compose ps
```

在宿主机运行 `pnpm seed`。它使用开发模式的 Payload 建表。默认空白预设只建立表结构，设置 `SITE_PRESET=deltropy` 后才会导入附带的示例文章、补齐 Deltropy 默认站点设置，并把开发者指南与组织页创建为可在后台编辑的预设页面（`deltropy-*`）。旧示例若标题与摘要仍匹配且缺少正文，会补入对应语言的正文。重复运行只补齐缺失项，已有正文、草稿、页面与设置修改都会保留。生产容器只带运行时文件，不带开发命令。

访问 `http://localhost:3000/admin`，首次注册时将角色选为 Admin。先在隔离环境完成注册，再开放访问。默认 Web 端口映射到本机，数据库仅映射到本机 5432。用 `/api/posts?locale=all` 检查两种语言的正文，用 `/p/<slug>` 检查已发布的 CMS 页面。公开资讯和订阅源读取 CMS 中的已发布文章。

已有生产库请先备份数据库及媒体卷，在副本上审查和验证迁移。生产模式关闭自动推送结构，演示初始化不能代替生产迁移。在后台 SMTP 设置中配置邮件推送服务，保存后可发送测试邮件。已有实例升级参照 [部署指南](../deploy/README.md)：v0.1.4 无需 SQL 迁移，切换镜像后重建 Web 容器即可；从 v0.1.2 升级需要 `deploy/member-accounts.sql` 与 `deploy/sender-name.sql`（更早版本另需 `deploy/public-url.sql` 与 `deploy/announcements-notified.sql`）。预设页面与默认站点设置无需新的 SQL 脚本；已有 Deltropy 库如需在后台编辑预设页面，可在备份后用开发环境连接同一数据库运行一次 `pnpm seed`，它只创建缺失的预设页面并补齐为空的站点设置，不覆盖已有内容。

## 日常操作

用 `docker compose logs --tail 100 web` 查看启动错误。用 `docker compose stop` 停止服务并保留数据。开发时可以只运行数据库，再用 `pnpm dev` 启动前台与后台，避免与容器占用同一个 Web 端口。
