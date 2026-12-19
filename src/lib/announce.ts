import { announcementHref, announcementTitle, announcementVisible, visibleAnnouncements } from './announcements'
import { notifyWebhooks } from './webhooks'
import { siteUrl } from './preset'
import type { Payload, PayloadRequest } from 'payload'
import type { Locale } from './i18n'

type Notice = {
  id: number
  title?: unknown
  href?: string | null
  active?: boolean | null
  publishedAt?: string | null
  notifiedAt?: string | null
  updatedAt?: string | null
}

function titlesOf(value: unknown) {
  return value && typeof value === 'object' ? value as Partial<Record<Locale, string>> : { en: String(value || '') }
}

export async function notifyAnnouncement(payload: Payload, doc: Notice) {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const href = announcementHref(doc.href)
  const base = siteUrl(settings)
  const titles = titlesOf(doc.title)
  await notifyWebhooks(payload, {
    event: 'announcement.published',
    title: announcementTitle(titles, 'en'),
    summary: announcementTitle(titles, 'zh-CN'),
    url: !href ? base + '/' : href.startsWith('http') || href.startsWith('#') ? href : base + href,
    publishedAt: doc.publishedAt || doc.updatedAt || new Date().toISOString(),
  })
}

export async function syncAnnouncementNotice(payload: Payload, doc: Notice, req?: PayloadRequest) {
  if (!announcementVisible(doc)) {
    if (!doc.notifiedAt) return
    await payload.update({
      collection: 'announcements', id: doc.id, data: { notifiedAt: null },
      req, overrideAccess: true, context: { announce: true },
    })
    return
  }
  if (doc.notifiedAt) return
  await notifyAnnouncement(payload, doc)
  await payload.update({
    collection: 'announcements', id: doc.id, data: { notifiedAt: new Date().toISOString() },
    req, overrideAccess: true, context: { announce: true },
  })
}

export async function dueAnnouncements(payload: Payload) {
  const now = new Date()
  const { docs } = await payload.find({
    collection: 'announcements', locale: 'all', pagination: false, depth: 0, overrideAccess: true,
    where: { and: [visibleAnnouncements(now), { or: [{ notifiedAt: { exists: false } }, { notifiedAt: { equals: null } }] }] },
  })
  for (const doc of docs) await syncAnnouncementNotice(payload, doc)
}
