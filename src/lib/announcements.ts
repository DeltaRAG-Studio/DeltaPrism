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

export const DISMISSED_ANNOUNCEMENTS_KEY = 'delta.dismissed-announcements'
const MAX_DISMISSED = 200

export function parseDismissedAnnouncements(raw: string | null): number[] {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const ids = parsed.filter((id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0)
    return [...new Set(ids)].slice(-MAX_DISMISSED)
  } catch {
    return []
  }
}

export function serializeDismissedAnnouncements(ids: Iterable<number>): string {
  return JSON.stringify([...new Set(ids)].slice(-MAX_DISMISSED))
}
