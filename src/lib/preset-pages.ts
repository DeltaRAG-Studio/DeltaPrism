import { notFound } from 'next/navigation'
import { FEEDS_INTRO, pageData } from '../config/preset-pages'
import { LOCALES, type Locale } from './i18n'
import { demo, replaceDefaultOrigin } from './preset'
import { cms } from './public-content'
import type { Page } from '@/payload-types'

export type PageContent = Pick<Page, 'layout' | 'title' | 'description'>
export type Translations = Partial<Record<Locale, PageContent>> & { en: PageContent }

const LEGACY_FEEDS_INTRO = {
  en: 'Read posts and releases without an account. Examples use the default local port. Substitute your deployed origin.',
  'zh-CN': '无需账号即可读取文章与版本更新。示例使用本地默认端口，部署后替换为实际域名。',
} as const

export function withFeedsOrigin(page: Translations, baseUrl: string): Translations {
  const localized = replaceDefaultOrigin(page, baseUrl)
  for (const [locale, content] of Object.entries(localized)) {
    if (!content) continue
    const legacy = LEGACY_FEEDS_INTRO[locale as keyof typeof LEGACY_FEEDS_INTRO] ?? LEGACY_FEEDS_INTRO.en
    const current = FEEDS_INTRO[locale as keyof typeof FEEDS_INTRO] ?? FEEDS_INTRO.en
    if (content.description === legacy) content.description = current
  }
  return localized
}

export async function readPresetPage(key: string): Promise<Translations> {
  const client = demo && await cms()
  const fallback = { en: pageData(key, 0), 'zh-CN': pageData(key, 1) }
  if (!client) return fallback
  const { docs: [doc] } = await client.find({
    collection: 'pages', locale: 'all', limit: 1, depth: 0, draft: false,
    where: { slug: { equals: fallback.en.slug } },
  })
  // Older deployments can still serve the built-in guide before the first seed.
  if (!doc) return fallback
  if (doc._status !== 'published') notFound()
  const translated = (locale: Locale): PageContent => {
    // Payload types describe a single locale even when querying all translations.
    function value<T>(field: T): T {
      if (!field || typeof field !== 'object') return field
      const map = field as Partial<Record<Locale,T>>
      return map[locale] ?? map.en ?? map['zh-CN'] ?? field
    }
    return {
      title: value(doc.title), description: value(doc.description),
      layout: doc.layout?.map(block => {
        if (block.blockType === 'richContent') return { ...block, content: value(block.content) }
        if (block.blockType === 'hero') return { ...block, headline: value(block.headline), subheadline: value(block.subheadline) }
        return { ...block, heading: value(block.heading), caption: value(block.caption) }
      }),
    }
  }
  const pages: Translations = { en: translated('en') }
  for (const locale of LOCALES) {
    if (locale !== 'en' && (doc.title as unknown as Partial<Record<Locale,string>>)[locale]) pages[locale] = translated(locale)
  }
  return pages
}
