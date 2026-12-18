# 本地与自托管

使用 Docker Compose、Node.js 22 的最新补丁版及 pnpm 12。先安装依赖，再复制环境模板。已有配置请保留。

```sh
pnpm install --frozen-lockfile
cp .env.example .env
```

为 PostgreSQL 密码和 Payload 密钥分别运行一次 `openssl rand -hex 32`。更新 `.env` 中的 `POSTGRES_PASSWORD`、`DATABASE_URL` 和 `PAYLOAD_SECRET`。本机连接串里的密码要与数据库密码一致。设置 `NEXT_PUBLIC_SERVER_URL` 为浏览器实际使用的站点地址。

## 空库演示

```sh
docker compose up -d --wait postgres
pnpm seed
docker compose up -d --build web
docker compose ps
```

在宿主机运行 `pnpm seed`。它使用开发模式的 Payload 建表，导入五篇中英文示例，按 slug 检查重复项。旧示例若标题与摘要仍匹配且缺少正文，会补入对应语言的正文。已有正文和草稿会保留。生产容器只带运行时文件，不带开发命令。

访问 `http://localhost:3000/admin`，首次注册时将角色选为 Admin。先在隔离环境完成注册，再开放访问。默认 Web 端口映射到所有网卡，数据库仅映射到本机 5432。用 `/api/posts?locale=all` 检查两种语言的正文，用 `/p/<slug>` 检查已发布的 CMS 页面。公开资讯和订阅源仍读取 `src/lib/content/posts.ts`，编辑 CMS 示例不会同步改写这些文件。

已有生产库请先备份数据库及媒体卷，在副本上审查和验证迁移。生产模式关闭自动推送结构，演示初始化不能代替生产迁移。项目没有内置发信服务，默认将开发邮件写入控制台。

## 日常操作

用 `docker compose logs --tail 100 web` 查看启动错误。用 `docker compose stop` 停止服务并保留数据。开发时可以只运行数据库，再用 `pnpm dev` 启动前台与后台，避免与容器占用同一个 Web 端口。
