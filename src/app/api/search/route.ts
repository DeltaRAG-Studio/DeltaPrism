import { demo } from '@/lib/preset'
import { NextResponse } from 'next/server'
import { getAllStudies } from '@/lib/content/studies'
import { articles } from '@/lib/public-content'
import { getSnapshotChangelog } from '@/lib/changelog'

export interface SearchHit {
  type: 'study' | 'news' | 'changelog'
  title: string
  subtitle: string
  href: string
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = (searchParams.get('q') || '').trim().toLowerCase()
  const lang = searchParams.get('lang') || 'en'
  const isZh = lang.startsWith('zh')

  const hits: SearchHit[] = []

  // 1. News / Blog posts
  for (const post of await articles()) {
    const title = isZh ? post.title.zh : post.title.en
    const excerpt = isZh ? post.excerpt.zh : post.excerpt.en
    const hay = `${post.title.en} ${post.title.zh} ${post.excerpt.en} ${post.excerpt.zh} ${post.tags.join(' ')}`.toLowerCase()
    if (!q || hay.includes(q)) {
      hits.push({
        type: 'news',
        title,
        subtitle: excerpt,
        href: `/news/${post.slug}`,
      })
    }
  }

  if (!demo) return NextResponse.json({ hits: hits.slice(0, 12) })
  // 2. All 11 Research Studies
  for (const study of getAllStudies()) {
    const title = `${study.code} · ${study.titles[isZh ? 'zh-CN' : 'en']}`
    const summary = study.summaries[isZh ? 'zh-CN' : 'en']
    const hay = [
      study.code,
      study.slug,
      ...Object.values(study.titles),
      summary.method,
      summary.finding,
    ]
      .join(' ')
      .toLowerCase()
    if (!q || hay.includes(q)) {
      hits.push({
        type: 'study',
        title,
        subtitle: summary.finding,
        href: `/experiments/${study.slug}`,
      })
    }
  }

  // 3. Changelog releases
  for (const rel of getSnapshotChangelog().slice(0, 8)) {
    const title = rel.released ? `DeltaRAG Studio ${rel.id}` : 'Unreleased'
    const text = rel.bodyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    const hay = `${title} ${rel.date} ${text}`.toLowerCase()
    if (!q || hay.includes(q)) {
      hits.push({
        type: 'changelog',
        title: `${title}${rel.date ? ` · ${rel.date}` : ''}`,
        subtitle: text.slice(0, 140),
        href: `/changelog#${rel.id}`,
      })
    }
  }

  return NextResponse.json({ hits: hits.slice(0, 12) })
}
