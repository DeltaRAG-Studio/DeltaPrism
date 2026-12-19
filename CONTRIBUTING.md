# 参与 DeltaPrism

按照 [本地与自托管](docs/self-hosting.md) 启动 PostgreSQL 并初始化本地演示库。浏览器测试默认在 127.0.0.1 的 3271 端口启动开发服务，也可以复用该端口上的本地实例。

```sh
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

已有 Chrome 时可用 `PW_CHANNEL=chrome pnpm test:e2e`。在 `test-results/` 检查手机与桌面截图。提交界面修改时附上对应尺寸的前后对比，说明如何复现和验证。新增正文时检查中英文段落和来源链接。请勿提交本地密钥、数据库导出或上传媒体。

[品牌指南](docs/themes.md) 说明图标和主题令牌的维护方式。生产环境的旧 HTML 路由已经完成重定向；`legacy/` 仍留作对照，确认没有旧链接流量后再删除。DeltaRAG Studio 发版后同步更新 `content/changelog/snapshot.md`。

主分支和拉取请求运行验证工作流。原仓库推送 v 开头的标签并通过验证后，工作流会向 GHCR 发布同名标签的 amd64 和 arm64 镜像。发布前检查版本号、变更记录和镜像权限。
