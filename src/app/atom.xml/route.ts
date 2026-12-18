import { articles } from '@/lib/public-content'
import { getSnapshotChangelog } from '@/lib/changelog'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://deltarag.org'
  const posts = await articles()
  const releases = getSnapshotChangelog().slice(0, 6)
  const updated = new Date().toISOString()

  const entries = [
    ...posts.map(
      (post) => `  <entry>
    <title><![CDATA[${post.title.en.replaceAll(']]>', ']]]]><![CDATA[>')}]]></title>
    <id>${siteUrl}/news/${post.slug}</id>
    <link href="${siteUrl}/news/${post.slug}" />
    <updated>${post.publishedAt}T00:00:00Z</updated>
    <summary><![CDATA[${post.excerpt.en.replaceAll(']]>', ']]]]><![CDATA[>')}]]></summary>
  </entry>`,
    ),
    ...releases.map(
      (entry) => `  <entry>
    <title><![CDATA[${entry.released ? `DeltaRAG Studio ${entry.id}` : 'DeltaRAG Studio Unreleased'}]]></title>
    <id>${siteUrl}/changelog#${entry.id}</id>
    <link href="${siteUrl}/changelog#${entry.id}" />
    <updated>${entry.date ? `${entry.date}T00:00:00Z` : updated}</updated>
    <content type="html"><![CDATA[${entry.bodyHtml}]]></content>
  </entry>`,
    ),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>DeltaPrism — DeltaRAG Studio News, Research &amp; Releases</title>
  <id>${siteUrl}/</id>
  <link href="${siteUrl}/atom.xml" rel="self" />
  <link href="${siteUrl}/" />
  <updated>${updated}</updated>
${entries.join('\n')}
</feed>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/atom+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
