# DeltaPrism

Deltropy 的公开站点。第一屏是品牌与海底白门动效，向下是资讯、产品和研究。品牌句是 *Engineering for an evolving world.* 理念是 *Observe the world. Preserve its changes. Understand what comes next.*

DeltaPrism is the public website for [Deltropy](https://github.com/Deltropy). It hosts the DeltaRAG Studio and DeltaRAG-CLI landings, the DeltaSeed and DeltaPrism pages, the experiment hub, and the editorial briefing. The first screen is reserved for the animated homepage. Briefing, products, and research start on the next screen.

## Stack

- Next.js 16 (App Router, React 19, `output: "standalone"`)
- Payload CMS 3 and PostgreSQL 16 for posts, pages, media, subscribers, and webhooks
- Git content in `content/studies` for Stage 0 through Exp 10
- Tailwind CSS v4, Motion, GSAP, Lenis
- Docker Compose for a self-hosted copy

Interface copy covers English, Simplified Chinese, Traditional Chinese, Japanese, German, French, and Spanish.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Full-viewport homepage, then the briefing |
| `/news` | Editorial posts |
| `/products` | Product index |
| `/product/deltarag` | DeltaRAG Studio narrative, demo, evidence, quickstart |
| `/products/studio` | Redirect to DeltaRAG Studio |
| `/products/cli` | `pip install deltarag` landing and real subcommands |
| `/product/deltaseed` | SaaS base: identity, SSO, usage, billing |
| `/product/deltaprism` | This project |
| `/developers/studio`, `/developers/cli` | 本地部署与命令行同步 |
| `/developers/seed`, `/developers/prism`, `/developers/feeds` | 工作空间、站点部署和订阅源接入 |
| `/experiments` | Eleven studies |
| `/changelog` | DeltaRAG Studio release notes |
| `/organization` | Brand lines and contact |
| `/admin` | Payload console |

Cover art does not carry a text label in the corner. The header uses the [Deltropy symbol](public/logo.svg) with blue dots forming a dark navy D. See the [theme guide](docs/themes.md).

## 后台配置

登录 `/admin/globals/site-settings` 后可以编辑品牌、首页、导航、产品、内容与订阅、页脚与联系。保存后刷新公开页面查看。站点设置对外可读，勿填写密钥。

- 在“导航”中拖动菜单条目调整顺序。启用新闻中心一级菜单后，组织菜单中的资讯入口会自动移到新闻中心。
- 在“内容与订阅”中添加自定义段落，按页面分别填写中英文标题、正文和链接。开发者指南的基础内容分别存放于 `src/app/(frontend)/developers/` 下。
- 配置数据库后，公开文章来自 Posts 中已发布的记录。取消发布后，文章会从资讯、搜索和订阅源移除。未配置数据库时展示随项目附带的文章。
- 现有生产数据库升级前请先备份并在测试库审阅和应用 Payload 迁移。新增站点设置和文章元数据需要对应的数据表和字段。开发模式自动同步表结构。

## Local development

Use a current Node 22 patch release and pnpm 12 for development and tests.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The homepage, product landings, studies, and bundled posts render without a database. `/admin` and CMS-backed pages need PostgreSQL:

```bash
cp .env.example .env
# Match DATABASE_URL to POSTGRES_PASSWORD and set PAYLOAD_SECRET
docker compose up -d --wait postgres
pnpm seed
pnpm dev
```

`pnpm build` uses placeholder database credentials and does not require a live server. `pnpm typecheck` runs `tsc --noEmit`.

## Self-hosting

```bash
# After configuring .env on a fresh machine
docker compose up -d --wait postgres
docker compose run --rm --build init
docker compose up -d --build web
```

The web process listens on loopback port 3000 by default. The initialization container creates the schema and seeds bundled articles; use it for initial installation and review schema changes before upgrading existing databases. Tagged images are published to ghcr.io/deltropy/deltaprism. Set DELTAPRISM_IMAGE to a versioned image and run docker compose pull web followed by docker compose up -d --no-build web. Postgres is bound to `127.0.0.1:5432`. Media is stored in the `deltaprism_media` volume. Change `PAYLOAD_SECRET` and `POSTGRES_PASSWORD` before the machine is reachable by anyone else.

Deployment notes for the existing deltarag.org host live in [`deploy/README.md`](deploy/README.md). The longer design plan is [`ROADMAP.md`](ROADMAP.md). Release history for this repository is [`CHANGELOG.md`](CHANGELOG.md). DeltaRAG Studio's own changelog is rendered on `/changelog` from `content/changelog/snapshot.md`.

See [self-hosting](docs/self-hosting.md) and [contributing](CONTRIBUTING.md) for initialization, checks and deployment details. The public newsroom reads bundled articles. Seeding adds bilingual copies to Payload for editing.

## License

MIT. See [LICENSE](LICENSE).

## 文章格式

在 Posts 中为当前语言填写 Markdown，保存草稿或发布。正文留空时继续使用该语言的富文本。支持 GitHub 风格表格、任务列表、代码块、行内及独立公式。Mermaid 使用本地依赖按需渲染，不接受内联配置，语法错误时展示原文。原始 HTML 不作为可执行内容插入。

````markdown
## 示例
行内公式 $E=mc^2$。

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$

```mermaid
flowchart LR
  A[草稿] --> B[发布] --> C[订阅]
```
````

新增的文章 Markdown、首页中文标题字段需要先同步数据库结构。已有生产库请在备份后审阅并应用迁移。

### Obsidian Vault 与文章封面

在文章后台填入笔记路径（例如 `Guides/Start.md`）和别名，或从本地导入。只对自己有权公开的资料运行第二条命令。命令行写入时会把新笔记保存为草稿，**引用的附件会立即公开**。后台首页和侧栏均有 Obsidian Vault 入口，命令行使用相同的比对逻辑。

```sh
VAULT_DIR="/path/to/vault" pnpm vault
VAULT_DIR="/path/to/vault" VAULT_IMPORT=drafts pnpm vault
```

后台可选择文件夹、ZIP，或 GitHub / GitLab 公开或私有仓库 HTTPS 地址（可选分支、标签、子目录）。预览能查看正文与源码、双链、未解析引用和附件。确认导入时会重新比对来源和后台。每批最多 2000 个文件、64 MB，每篇 Markdown 最多 2 MB。

#### 私有仓库和定时同步

在后台打开 Obsidian Vault → Git 仓库，填写仓库地址和只读访问令牌。不要把令牌放在 URL 中。GitHub 使用限定到目标仓库的 Contents 读取权限，GitLab 使用能读取仓库归档的只读 API 令牌。仅预览、手动导入时不保存令牌。保存定时任务时，服务端使用 PAYLOAD_SECRET 派生的密钥加密令牌，绑定当前账户和仓库。设置至少 32 个字符的随机密钥，轮换后重新填写令牌。

- 每个账户一个定时任务，间隔 5 到 43200 分钟。常驻 Next.js 进程每 30 秒检查到期任务，服务停止时暂停，重新启动后补跑到期任务一次。可查看结果、立即执行或移除任务。多实例使用 PostgreSQL 咨询锁避免同时写入。
- 每轮下载归档并比较内容摘要。仅写入新增或变化的草稿，跳过冲突，不向 Git 推送。Git 导入和定时同步默认关闭公开附件，开启后即使文章仍是草稿，附件也能被公开访问。
- 点击「预览导入」读取当前来源。冲突笔记支持保留后台、采用来源或手动合并 Markdown，手动合并沿用后台元数据。附件显示双方 SHA-256，可保留或替换。确认后同一对版本不会重复冲突，任一侧再次修改会重新比较。
- 导入过程是逐项写入，中断后重新预览并核对剩余项目。已有同名记录且没有历史摘要时，不自动覆盖。

同一路径代表同一份内容。仅新增或更新自上次导入后未被后台改写的内容，遇到冲突可在预览页查看差异并逐项处理。没有历史摘要的旧记录如与来源不一致也会被保护。源文件删除或移动不会删除后台记录。导出 ZIP 包含带 Vault 路径的最新笔记（包括草稿，按导入语言导出）及对应媒体，保留子目录、双链和 YAML 属性。不同仓库共用路径空间，建议使用不同的顶层文件夹。

导入会忽略隐藏目录和符号链接，读取 YAML 的 title、aliases、tags、description、lang（en 或 zh-CN）。预览时检查未解析的路径。重名笔记宜写出完整路径。仅已发布的目标可链接，正文底部列出反向链接。

- `[[Guides/Start#安装|安装指南]]`、`[[Start#^step1]]` 指向标题和段落块，段末写 ` ^step1`。
- `![[Start#安装]]` 显示笔记节选卡片，最多 320 字符，不递归展开。
- `![[图.png|480]]`、`![[示例.mp4]]`、`![[录音.wav]]`、`![[手册.pdf#page=2]]` 内嵌媒体。TXT、CSV、ZIP 显示下载入口。也支持 Markdown 相对路径。
- 自动封面按文章标识和类别生成，后台可指定柔雾、晨光、深海或暮色。上传自定义封面后优先使用原图。

生产环境需先创建 vault-jobs 集合的数据库结构，并迁移 Posts 的 coverStyle、vaultPath、aliases、vaultHash、vaultMeta 及 Media 的 vaultPath、vaultHash 字段和对应版本表。
