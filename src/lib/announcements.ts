import type { Locale } from './i18n'
import type { Where } from 'payload'

export interface PublicAnnouncement {
  id: number
  titles: Partial<Record<Locale,string>>
  href?: string | null
}

export function visibleAnnouncements(now = new Date()): Where {
  return { and: [
    { active: { equals: true } },
    { or: [{ publishedAt: { exists: false } }, { publishedAt: { less_than_equal: now.toISOString() } }] },
  ] }
}

export function announcementHref(value?: string | null) {
  if (!value) return undefined
  return /^(https?:\/\/[^/]|\/(?!\/)|#)[^\s\\]*$/i.test(value) ? value : undefined
}

export function announcementTitle(titles: Partial<Record<Locale, string>>, locale: string) {
  const language = locale.startsWith('zh') ? 'zh-CN' : 'en'
  return titles[locale as Locale] || titles[language] || titles.en || titles['zh-CN'] || Object.values(titles).find(Boolean) || ''
}

export function announcementVisible(doc: { active?: boolean | null; publishedAt?: string | null }, now = new Date()) {
  if (!doc.active) return false
  if (!doc.publishedAt) return true
  return Date.parse(doc.publishedAt) <= now.getTime()
}
