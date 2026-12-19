import { expect, test } from 'vitest'
import {
  announcementHref,
  announcementTitle,
  announcementVisible,
  parseDismissedAnnouncements,
  serializeDismissedAnnouncements,
  visibleAnnouncements,
} from '../../src/lib/announcements'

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

test('dismissed announcement ids round-trip through storage safely', () => {
  expect(parseDismissedAnnouncements(null)).toEqual([])
  expect(parseDismissedAnnouncements('not json')).toEqual([])
  expect(parseDismissedAnnouncements('{"id":1}')).toEqual([])
  expect(parseDismissedAnnouncements('[1,"2",-3,0,1.5,2,1]')).toEqual([1, 2])
  expect(parseDismissedAnnouncements(serializeDismissedAnnouncements([3, 1, 3]))).toEqual([3, 1])
})
