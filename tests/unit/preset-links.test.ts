import { expect,test } from 'vitest'
import { EDITORIAL_POSTS } from '../../src/lib/content/preset-posts'
import { reports, reportBaseMarkdown } from '../../src/lib/content/reports'

const all = [...EDITORIAL_POSTS, ...reports]
const slugs = new Set(all.map(post => post.slug))

function wikilinks(markdown: string | null | undefined) {
  const withoutCode = (markdown || '').replace(/`[^`]*`/g, '')
  return [...withoutCode.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)].map(match => match[1].trim())
}

test('every preset editorial article ships localized Markdown with related links',()=>{
  for (const post of EDITORIAL_POSTS) {
    expect(post.markdown?.en, post.slug).toContain('## Related reading')
    expect(post.markdown?.['zh-CN'], post.slug).toContain('## 相关阅读')
    expect(wikilinks(post.markdown?.en).length, post.slug).toBeGreaterThanOrEqual(4)
    expect(wikilinks(post.markdown?.['zh-CN']).length, post.slug).toBeGreaterThanOrEqual(4)
  }
})

test('every preset report adds related links beyond the baseline Markdown',()=>{
  for (const post of reports) {
    const baseline = reportBaseMarkdown.get(post.slug)
    expect(baseline, post.slug).toBeTruthy()
    for (const locale of ['en','zh-CN'] as const) {
      const markdown = post.markdown?.[locale] || ''
      expect(markdown.startsWith(baseline![locale]), post.slug + ' ' + locale).toBe(true)
      expect(markdown.length, post.slug + ' ' + locale).toBeGreaterThan(baseline![locale].length)
      expect(wikilinks(markdown).length, post.slug + ' ' + locale).toBeGreaterThanOrEqual(3)
    }
  }
})

test('preset wikilinks only target preset posts and form a connected graph',()=>{
  const incoming = new Map<string, number>()
  let total = 0
  for (const post of all) {
    for (const target of [...wikilinks(post.markdown?.en), ...wikilinks(post.markdown?.['zh-CN'])]) {
      expect(slugs.has(target), `${post.slug} -> ${target}`).toBe(true)
      incoming.set(target, (incoming.get(target) || 0) + 1)
      total++
    }
  }
  expect(total).toBeGreaterThan(120)
  for (const post of all) expect(incoming.get(post.slug) || 0, post.slug).toBeGreaterThan(0)
})
