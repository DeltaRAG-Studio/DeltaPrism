import { Guide } from '../guide'
export default function Page() {
  return <Guide title={['Deploy DeltaPrism','部署 DeltaPrism']}
    intro={['Start with a fresh checkout, Node 22, pnpm 12 and Docker Compose. Use a new database for this walkthrough.','准备 Node 22、pnpm 12 和 Docker Compose。以下流程适用于全新数据库。']}
    steps={[
      [['Prepare the site','准备站点'],['Set a private PAYLOAD_SECRET and a database password. Match DATABASE_URL to POSTGRES_PASSWORD and set NEXT_PUBLIC_SERVER_URL to the public origin.','设置独立的 PAYLOAD_SECRET 和数据库密码。确保 DATABASE_URL 与 POSTGRES_PASSWORD 一致，并将 NEXT_PUBLIC_SERVER_URL 设为站点公开地址。'],
        'git clone https://github.com/Deltropy/DeltaPrism.git\ncd DeltaPrism\npnpm install --frozen-lockfile\ncp .env.example .env'],
      [['Initialize and start','初始化并启动'],['Wait for PostgreSQL, then initialize the sample posts. On an existing production site, back up first and use reviewed schema migrations.','等待 PostgreSQL 就绪，再初始化示例文章。已有生产站点请先备份并使用审核过的数据库迁移。'],
        'docker compose up -d --wait postgres\npnpm seed\ndocker compose up -d --build web\ndocker compose ps'],
      [['Publish a first post','首次发布'],['Open http://localhost:3000/admin privately and register the first account. Save Site settings, then publish a post with a unique slug. Check /news and /feed.json.','先在受限环境打开 http://localhost:3000/admin 注册首个账号。保存站点设置，在 Posts 中填写唯一 slug 并发布，检查 /news 和 /feed.json。']],
    ]} />
}
