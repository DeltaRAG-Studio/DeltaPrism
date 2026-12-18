import type { EditorialPost } from './posts'
import { getAllStudies, type StudyData } from './studies'
import { studioName } from '../product-name'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

function article(study: StudyData): EditorialPost {
  const { slug, titles, summaries, code, id } = study
  const raw: { en?: string; 'zh-CN'?: string } = JSON.parse(
    readFileSync(join(process.cwd(), 'content/reports', slug + '.json'), 'utf8'),
  )
  const text = (locale: 'en' | 'zh-CN') => {
    const { method, limit } = summaries[locale]
    const full = raw[locale] || raw.en || raw['zh-CN']
    if (!full) throw Error('Missing archived report ' + slug)
    const note = raw[locale] ? '' : locale === 'en'
      ? '> The original report below is in Chinese.\n\n'
      : '> 以下为英文原版报告。\n\n'
    return method + '\n\n' + limit + '\n\n' + note + studioName(full)
  }
  const day = study.reportUrl.match(/2026-12-\d\d/)?.[0] ?? (slug === 'exp4' ? '2026-12-06' : '2026-12-12')
  return {
    slug: 'report-' + slug, category: 'research', publishedAt: day,
    title: { en: code + ' · ' + titles.en, zh: code + ' · ' + titles['zh-CN'] },
    excerpt: { en: summaries.en.finding, zh: summaries['zh-CN'].finding },
    author: 'Deltropy Research', tags: [code, 'DeltaRAG Studio'], accentHue: (194 + id*23)%360,
    readingMinutes: Math.ceil((raw['zh-CN'] || raw.en || '').length / (raw['zh-CN'] ? 480 : 1100)),
    markdown: { en: text('en'), 'zh-CN': text('zh-CN') },
    relatedStudy: '/experiments/' + slug, sections: [],
  }
}

export const reports = getAllStudies().map(article)
export const reportIndex = reports.map(({ markdown: _body, ...metadata }) => metadata)
