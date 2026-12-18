import { articles } from '@/lib/public-content'
import { getSnapshotChangelog } from '@/lib/changelog'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://deltarag.org'
  const posts = await articles()
  const releases = getSnapshotChangelog().slice(0, 6)

  const postItems = posts.map((post) => {
    const link = `${siteUrl}/news/${post.slug}`
    const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString()
    return `    <item>
      <title><![CDATA[${post.title.en.replaceAll(']]>', ']]]]><![CDATA[>')}]]></title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${post.excerpt.en.replaceAll(']]>', ']]]]><![CDATA[>')}]]></description>
    </item>`
  })

  const releaseItems = releases.map((entry) => {
    const title = entry.released ? `DeltaRAG Studio ${entry.id}` : 'DeltaRAG Studio Unreleased'
    const link = `${siteUrl}/changelog#${entry.id}`
    const pubDate = entry.date ? new Date(`${entry.date}T00:00:00Z`).toUTCString() : new Date().toUTCString()
    return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${entry.bodyHtml}]]></description>
    </item>`
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>DeltaPrism — DeltaRAG Studio News, Research &amp; Releases</title>
    <link>${siteUrl}</link>
    <description>Retrieval that keeps up with changing documents.</description>
    <language>en</language>
${[...postItems, ...releaseItems].join('\n')}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
