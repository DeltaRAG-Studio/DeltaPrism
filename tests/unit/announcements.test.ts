import { expect, test } from 'vitest'
import { announcementHref, announcementTitle, announcementVisible, visibleAnnouncements } from '../../src/lib/announcements'

test('only active announcements that have reached their publish time are public', () => {
  const now = new Date('2026-12-19T12:00:00.000Z')
  expect(announcementVisible({ active: true }, now)).toBe(true)
  expect(announcementVisible({ active: true, publishedAt: '2026-12-19T11:00:00.000Z' }, now)).toBe(true)
  expect(announcementVisible({ active: true, publishedAt: '2026-12-19T13:00:00.000Z' }, now)).toBe(false)
  expect(announcementVisible({ active: false }, now)).toBe(false)
  expect(visibleAnnouncements(now)).toEqual({ and: [
    { active: { equals: true } },
    { or: [{ publishedAt: { exists: false } }, { publishedAt: { less_than_equal: now.toISOString() } }] },
  ] })
})

test('announcement links accept site paths, fragments and HTTP(S) URLs', () => {
  for (const href of ['/product/deltaprism', '#briefing', 'https://deltropy.com/news', 'http://127.0.0.1:3000/admin']) {
    expect(announcementHref(href)).toBe(href)
  }
  for (const href of ['product/deltaprism', '//evil.example', 'javascript:alert(1)', 'https://example.com/a b']) {
    expect(announcementHref(href)).toBeUndefined()
  }
})

test('announcement titles fall back across locale, language and any saved translation', () => {
  expect(announcementTitle({ en: 'Launch', 'zh-CN': '上线' }, 'zh-TW')).toBe('上线')
  expect(announcementTitle({ 'zh-CN': '上线' }, 'en')).toBe('上线')
  expect(announcementTitle({ ja: '公開' }, 'de')).toBe('公開')
})
