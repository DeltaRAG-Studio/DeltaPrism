import { describe, expect, it } from 'vitest'
import { reports, reportIndex } from '../../src/lib/content/reports'
import { STUDY_SLUGS } from '../../src/lib/content/studies-meta'

describe('H5 report archive', () => {
  it('indexes every study without shipping the full papers in lists', () => {
    expect(reportIndex.map(p => p.slug)).toEqual(STUDY_SLUGS.map(slug => 'report-' + slug))
    expect(reportIndex.every(p => !('markdown' in p))).toBe(true)
  })

  it('retains the original tables, including both parts of Exp 8', () => {
    const counts = [2,1,1,6,10,5,11,4,11,9,3]
    reports.forEach((post, index) => {
      for (const locale of ['en','zh-CN'] as const) {
        const text = post.markdown?.[locale] || ''
        expect(text.match(/^\|\s*---/gm)?.length, post.slug + locale).toBe(counts[index])
      }
    })
  })
})
