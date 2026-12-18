import { Guide } from '../guide'
export default function Page() {
  return <Guide title={['Integrate the feeds','接入订阅源']}
    intro={['Read posts and releases without an account. Examples use the default local port. Substitute your deployed origin.','无需账号即可读取文章与版本更新。示例使用本地默认端口，部署后替换为实际域名。']}
    steps={[
      [['Choose a format','选择格式'],['Use RSS or Atom for readers and JSON Feed for scripts. Check the response before scheduling a poll.','阅读器可以选择 RSS 或 Atom，脚本推荐 JSON Feed。先确认端点能正常响应。'],
        'curl -fI http://localhost:3000/rss.xml\ncurl -fI http://localhost:3000/atom.xml\ncurl -fI http://localhost:3000/feed.json'],
      [['Read recent items','读取最新条目'],['Run this in Node 22. Inspect id and url separately. Release links can contain a fragment.','用 Node 22 执行。分别读取唯一标识和跳转地址，注意版本链接可能包含页内锚点。'],
        `node --input-type=module -e '
const response = await fetch("http://localhost:3000/feed.json")
if (!response.ok) throw Error(String(response.status))
const { items } = await response.json()
for (const item of items.slice(0, 5)) console.log(item.id, item.title, item.url)
'`],
      [['Avoid duplicate deliveries','避免重复推送'],['Persist each id after successful delivery. Posts use summary and releases use content_html. Sanitize HTML before rendering and back off if polling fails.','发送成功后再保存 id。文章摘要读 summary，版本说明读 content_html。展示前清理 HTML，拉取失败时逐步延长重试间隔。']],
    ]} />
}
