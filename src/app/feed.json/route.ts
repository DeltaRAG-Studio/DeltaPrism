import { NextResponse } from 'next/server'
import { articles } from '@/lib/public-content'
import { getSnapshotChangelog } from '@/lib/changelog'

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'https://deltarag.org'
  const posts = await articles()
  const releases = getSnapshotChangelog().slice(0, 6)

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'DeltaPrism — DeltaRAG Studio News, Research & Releases',
    home_page_url: siteUrl,
    feed_url: `${siteUrl}/feed.json`,
    description: 'Retrieval that keeps up with changing documents.',
    items: [
      ...posts.map((post) => ({
        id: `${siteUrl}/news/${post.slug}`,
        url: `${siteUrl}/news/${post.slug}`,
        title: post.title.en,
        summary: post.excerpt.en,
        date_published: `${post.publishedAt}T00:00:00Z`,
        tags: post.tags,
      })),
      ...releases.map((entry) => ({
        id: `${siteUrl}/changelog#${entry.id}`,
        url: `${siteUrl}/changelog#${entry.id}`,
        title: entry.released ? `DeltaRAG Studio ${entry.id}` : 'DeltaRAG Studio Unreleased',
        content_html: entry.bodyHtml,
        date_published: entry.date ? `${entry.date}T00:00:00Z` : undefined,
        tags: ['release'],
      })),
    ],
  }

  return NextResponse.json(feed, {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  })
}
