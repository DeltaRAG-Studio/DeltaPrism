import type { EditorialPost } from './posts'
import { getAllStudies, type StudyData } from './studies'
import { getEditorialPost } from './preset-posts'
import { studioName } from '../product-name'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Symmetric study relations so every preset report links to and from its neighbours.
const RELATED_STUDIES: Record<string, string[]> = {
  stage0: ['exp1', 'exp6'],
  exp1: ['stage0', 'exp2', 'exp6'],
  exp2: ['exp1', 'exp6'],
  exp3: ['exp4', 'exp8'],
  exp4: ['exp3', 'exp8'],
  exp5: ['exp7', 'exp10'],
  exp6: ['stage0', 'exp1', 'exp2'],
  exp7: ['exp5', 'exp9'],
  exp8: ['exp3', 'exp4'],
  exp9: ['exp7', 'exp10'],
  exp10: ['exp5', 'exp9'],
}

// Editorial articles that reference each report, linked back from the report.
const RELATED_POSTS: Record<string, string[]> = {
  stage0: ['introducing-deltropy-and-deltaprism', 'deltarag-studio-and-cli'],
  exp1: ['deltarag-studio-and-cli'],
  exp2: ['deltarag-studio-and-cli'],
  exp3: ['introducing-deltropy-and-deltaprism', 'deltarag-studio-and-cli', 'region-level-multimodal-citations'],
  exp4: ['region-level-multimodal-citations'],
  exp5: ['point-in-time-retrieval-snapshots'],
  exp6: ['deltarag-studio-and-cli'],
  exp7: ['citation-drift-across-revisions'],
  exp8: ['region-level-multimodal-citations'],
  exp9: ['introducing-deltropy-and-deltaprism', 'citation-drift-across-revisions', 'point-in-time-retrieval-snapshots'],
  exp10: ['introducing-deltropy-and-deltaprism', 'deltarag-studio-and-cli', 'citation-drift-across-revisions', 'point-in-time-retrieval-snapshots'],
}

const STUDIES = getAllStudies()
const studyBySlug = new Map(STUDIES.map(study => [study.slug, study]))

function relatedMarkdown(study: StudyData, locale: 'en' | 'zh-CN') {
  const zh = locale === 'zh-CN'
  const items: string[] = []
  for (const slug of RELATED_STUDIES[study.slug] ?? []) {
    const target = studyBySlug.get(slug)
    if (target) items.push(`[[report-${slug}|${target.code} · ${target.titles[locale]}]]`)
  }
  for (const slug of RELATED_POSTS[study.slug] ?? []) {
    const post = getEditorialPost(slug)
    if (post) items.push(`[[${slug}|${post.title[zh ? 'zh' : 'en']}]]`)
  }
  if (!items.length) return ''
  return `\n\n## ${zh ? '相关阅读' : 'Related reading'}\n\n${zh ? '以下笔记与本文直接相关：' : 'Related notes from the same research programme:'}\n\n${items.map(item => '- ' + item).join('\n')}\n`
}

function baseText(study: StudyData, raw: { en?: string; 'zh-CN'?: string }, locale: 'en' | 'zh-CN') {
  const { method, limit } = study.summaries[locale]
  const full = raw[locale] || raw.en || raw['zh-CN']
  if (!full) throw Error('Missing archived report ' + study.slug)
  const note = raw[locale] ? '' : locale === 'en'
    ? '> The original report below is in Chinese.\n\n'
    : '> 以下为英文原版报告。\n\n'
  return method + '\n\n' + limit + '\n\n' + note + studioName(full)
}

// Baseline Markdown shipped before related links were added; seed uses it to
// upgrade untouched preset reports without overwriting editor changes.
const reportBaselines = new Map<string, { en: string; 'zh-CN': string }>()

function article(study: StudyData): EditorialPost {
  const { slug, titles, summaries, code, id } = study
  const raw: { en?: string; 'zh-CN'?: string } = JSON.parse(
    readFileSync(join(process.cwd(), 'content/reports', slug + '.json'), 'utf8'),
  )
  const base = { en: baseText(study, raw, 'en'), 'zh-CN': baseText(study, raw, 'zh-CN') }
  reportBaselines.set('report-' + slug, base)
  const text = (locale: 'en' | 'zh-CN') => base[locale] + relatedMarkdown(study, locale)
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

export const reports = STUDIES.map(article)
export const reportIndex = reports.map(({ markdown: _body, ...metadata }) => metadata)
export const reportBaseMarkdown: ReadonlyMap<string, { en: string; 'zh-CN': string }> = reportBaselines
