import { vaultBody } from './content/vault-body'
import { reports, reportIndex } from './content/reports'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from './i18n'
import type { Post, SiteSetting } from '@/payload-types'
import { getAllEditorialPosts, getEditorialPost, type EditorialPost } from './content/posts'

// Payload's local API returns locale maps for locale=all, but its generated fields describe one locale.
function localized<T>(value: T): Partial<Record<Locale, T>> {
  return value && typeof value === 'object' ? value as Partial<Record<Locale, T>> : {}
}

const cms = cache(async () => process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('build:build@') ? getPayload({ config }) : null)
export const settings = cache(async (): Promise<Partial<SiteSetting>> => {
  const client = await cms()
  return client ? client.findGlobal({ slug: 'site-settings', depth: 0 }) : {}
})

export const articles = cache(async (): Promise<EditorialPost[]> => {
  const client = await cms()
  if (!client) return [...getAllEditorialPosts(), ...reportIndex].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt))
  const { docs } = await client.find({
    collection: 'posts', locale: 'all', pagination: false, depth: 1, sort: '-publishedAt',
    select: { author: true, tags: true, readingMinutes: true, title: true, excerpt: true, slug: true, category: true, publishedAt: true, createdAt: true, featured: true, coverStyle: true, cover: true },
    where: { _status: { equals: 'published' } }, draft: false,
  })
  const org = (await settings()).organization || 'Deltropy'
  return docs.map(doc => {
    const sample = getEditorialPost(doc.slug) ?? reportIndex.find(p => p.slug === doc.slug)
    const title = localized(doc.title)
    const summary = localized(doc.excerpt)
    const en = title.en || title['zh-CN'] || doc.slug
    const excerpt = summary.en || summary['zh-CN'] || ''
    return {
      slug: doc.slug, category: doc.category || 'product',
      publishedAt: (doc.publishedAt || doc.createdAt).slice(0,10),
      title: { en, zh: title['zh-CN'] || en },
      excerpt: { en: excerpt, zh: summary['zh-CN'] || excerpt },
      author: doc.author || sample?.author || org, featured: !!doc.featured,
      tags: doc.tags ?? sample?.tags ?? [], accentHue: sample?.accentHue ?? 210,
      readingMinutes: doc.readingMinutes ?? sample?.readingMinutes ?? 1, relatedStudy: sample?.relatedStudy,
      sections: [], coverStyle: doc.coverStyle, cover: typeof doc.cover === 'object' ? doc.cover?.url : null,
    }
  })
})

export async function articleBody(slug: string) {
  const client = await cms()
  if (!client) return { markdown: reports.find(p => p.slug === slug)?.markdown }
  const { docs: [doc] } = await client.find({ collection: 'posts', locale: 'all', limit: 1,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] } })
  return { body: localized<Post['body']>(doc?.body), ...await vaultBody(client, slug, await articles()) }
}
