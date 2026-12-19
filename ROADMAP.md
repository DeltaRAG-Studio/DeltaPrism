# Deltropy 官网路线图

DeltaPrism 是 Deltropy 的官网与发布平台。生产站点运行在 `https://deltarag.org` 和 `https://deltropy.com`，当前发布版本是 **v0.1.3**。

产品边界保持不变：做好可自托管的官网、资讯、研究档案和订阅通道。DeltaRAG Studio、DeltaRAG-CLI 和 DeltaSeed 各自维护产品能力，官网负责把它们讲清楚并接到真实入口。

## 当前状态

| 项目 | 状态 |
| --- | --- |
| 生产版本 | `v0.1.3`，镜像 `ghcr.io/deltropy/deltaprism:v0.1.3`，amd64 与 arm64 |
| 远程 CI | `main` 与 `v0.1.3` 标签的 verify / image / release 均已通过 |
| 旧站切换 | `/index.html`、`/changelog.html`、`/experiments/*.html` 已 308 到新路由 |
| 首页与资讯 | 海洋首屏、资讯、产品、研究、订阅可用 |
| 研究档案 | Stage 0 至 Exp 10 可阅读 |
| 更新日志页 | 浏览器会拉取 DeltaRAG Studio 的 GitHub `CHANGELOG.md`，当前可见 `v0.3.8` |
| 成员目录 | 页面可用；成员资料 1:1 绑定后台账号，注册入口由站点设置「允许新成员注册」控制，生产库尚无公开成员 |
| 仓库版本 | `v0.1.3` 已发布；成员账号绑定、注册开关、SMTP 发件人名称、HTML 邮件与产品页更新日志已上线 |

## 已完成

### 建站与发布

- [x] Next.js 16、Payload CMS 3、PostgreSQL 16 与 Docker Compose 自托管。
- [x] Deltropy 海洋首屏、开门滚动叙事、七语言界面与亮色/深色主题。
- [x] 产品页、开发者指南、研究档案、资讯、搜索与 RSS / Atom / JSON Feed。
- [x] `blank` 与 `deltropy` 预设隔离，默认安装为空白站。
- [x] 成员目录、多作者署名、加载骨架、主题图标与本地化标题。
- [x] 成员资料绑定后台账号（1:1 唯一关联），站点设置控制是否开放新成员注册并自动创建绑定资料；`member` 角色与后台员工权限隔离。
- [x] SMTP 订阅确认、文章发布通知、退订链接、可配置发件人名称；邮件使用品牌化 HTML 模板并保留纯文本回退。
- [x] Obsidian Vault 导入、预览、冲突处理和定时同步。
- [x] `v0.1.0` 与 `v0.1.1` 发布，生产库按增量 SQL 升级并保留原数据卷。
- [x] `v0.1.2` 代码、文档与发布材料收口。
- [x] `v0.1.3` 发布：成员账号绑定、注册开关、SMTP 发件人名称、品牌化 HTML 邮件与 DeltaPrism 产品页更新日志。

### 发布验收

- [x] 远程 CI 通过，并核对已发布镜像同时包含 `linux/amd64` 与 `linux/arm64`。
- [x] 生产环境旧 HTML 路由完成一跳重定向。`legacy/` 仍留在仓库中，供对照，不进入运行镜像路径。

## v0.1.3 — 成员账号与邮件体验

这一版补齐成员账号治理和发信体验，并在产品页展示自身更新日志。

- [x] 成员资料 1:1 绑定后台账号，`member` 角色与后台员工权限隔离。
- [x] 站点设置「允许新成员注册」控制公开注册入口，开启后自动创建绑定资料。
- [x] SMTP 设置新增「发件人名称」，订阅确认、文章通知与测试邮件统一使用品牌化 HTML 模板并保留纯文本回退。
- [x] DeltaPrism 产品页新增更新日志区块，展示最新版本并实时拉取 GitHub `CHANGELOG.md`，离线回退到内置快照。
- [x] 新增 `deploy/member-accounts.sql` 与 `deploy/sender-name.sql` 增量升级脚本及回归测试。

## v0.1.2 — 运营收口

这一版只处理已经暴露的运营缺口，不扩展新的站点类型。

- [x] 两套预设的首页展示已启用且到达发布时间的通知。
- [x] SMTP 授权码可重新输入，保存后的值不回显。
- [x] 站点设置可填写公网 URL，邮件和订阅源优先使用该地址。
- [x] 文章首次发布、通知首次生效时，向已启用且订阅了对应事件的 Webhook 发送通知。
- [x] 把仓库内的 DeltaRAG Studio 更新日志快照同步到 `v0.3.8`，让 RSS、搜索和离线回退与更新日志页一致。
- [x] 为通知可见性、链接校验、公网 URL 和 Webhook 地址补上单测。
- [x] 公开接口只返回已发布页面和已列出成员；Webhook 仅管理员可读写。
- [x] 提供 `/sitemap.xml` 与 `/robots.txt`，并用公网 URL 生成 metadataBase 与 Open Graph。
- [x] 搜索覆盖产品、开发者指南、CMS 页面、成员和通知；空白预设也可搜索。
- [x] 定时通知到期后补发 Webhook，后台可发送 SMTP 测试邮件。
- [x] 发布前跑通 typecheck、单测和首页通知的浏览器检查。

### 上线后需要人工处理的内容

这些不是代码缺陷，但会直接影响访客看到的结果：

- 若重新启用首页通知，链接应指向 `/product/deltaprism`，并补上英文标题。当前生产接口未返回启用中的通知。
- `/organization/members` 仍是空目录。有可公开的成员资料后再录入。
- `deltropy.com` 的订阅源目前仍输出 `deltarag.org` 链接。在站点设置写入对应公网 URL 后才会分开。

## 下一步

按这个顺序推进，前一项没有收口之前不打开后面的产品面：

1. **上线 v0.1.3**：备份生产库与媒体卷，在恢复副本验证后应用 `deploy/member-accounts.sql` 与 `deploy/sender-name.sql`，切换镜像，并检查 `deltarag.org`、`deltropy.com`、产品页更新日志、成员注册开关与邮件设置。
2. **内容运营**：补成员资料、通知的中英文标题，以及需要对外发布的组织公告。
3. **快照同步**：每次 DeltaRAG Studio 发版更新 `content/changelog/snapshot.md`；每次 DeltaPrism 发版前运行 `pnpm changelog:sync` 更新 `content/changelog/deltaprism.md`。页面可以即时拉取 GitHub，RSS 和搜索仍读快照。
4. **归档清理**：确认一段时间没有旧链接流量后，再删除 `legacy/`。

## 明确不做

- 不把官网做成 DeltaRAG Studio 或 DeltaSeed 的控制台。
- 不在官网里重做检索、评测或账号体系。
- 不为空白预设默认灌入 Deltropy 示例内容。
- 不在未备份、未在副本验证的情况下改生产库结构。
