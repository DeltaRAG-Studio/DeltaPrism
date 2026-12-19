import { expect,test } from 'vitest'
import type { Payload } from 'payload'
import { knowledgeGraph } from '../../src/lib/content/graph'

const notes = [
  {
    slug: 'intro', vaultPath: 'Notes/Intro.md', aliases: [], category: 'organization', tags: ['start'],
    title: { en: 'Intro', 'zh-CN': '介绍' }, excerpt: { en: 'Intro summary', 'zh-CN': '介绍摘要' },
    publishedAt: '2026-12-18T00:00:00.000Z',
    markdown: { en: 'See [[Guide|the guide]].', 'zh-CN': '详见 [[Guide|指南]]。' },
  },
  {
    slug: 'guide', vaultPath: 'Notes/Guide.md', aliases: ['Handbook'], category: 'product', tags: [],
    title: { 'zh-CN': '指南' }, excerpt: {},
    publishedAt: '2026-12-19T00:00:00.000Z',
    markdown: {
      en: 'Back to [[Intro]]. Download ![[files/report.pdf]] and [CSV](/api/media/file/guide.csv).',
      'zh-CN': '返回 [[Intro]]。下载 ![[files/report.pdf]] 与 [CSV](/api/media/file/guide.csv)。',
    },
  },
]
const media = [
  { filename: 'report.pdf', url: '/api/media/file/report.pdf', mimeType: 'application/pdf', alt: '年度报告', filesize: 400, vaultPath: 'files/report.pdf' },
  { filename: 'guide.csv', url: '/api/media/file/guide.csv', mimeType: 'text/csv', alt: '数据表', filesize: 26, vaultPath: null },
  { filename: 'unused.png', url: '/api/media/file/unused.png', mimeType: 'image/png', alt: 'Unused', filesize: 10, vaultPath: null },
]
const client = {
  find: async ({ collection }: { collection: string }) => collection === 'posts' ? { docs: notes } : { docs: media },
} as unknown as Payload

test('knowledge graph collects post links, backlinks and referenced files',async()=>{
  const graph = await knowledgeGraph(client)
  expect(graph.postCount).toBe(2)
  expect(graph.fileCount).toBe(2)
  expect(graph.nodes.map(node=>node.id).sort()).toEqual(['file:guide.csv','file:report.pdf','post:guide','post:intro'])
  const edges = graph.edges.map(edge=>`${edge.source}->${edge.target}`).sort()
  expect(edges).toEqual([
    'post:guide->file:guide.csv',
    'post:guide->file:report.pdf',
    'post:guide->post:intro',
    'post:intro->post:guide',
  ])
  const guide = graph.nodes.find(node=>node.id==='post:guide')!
  expect(guide.title).toEqual({ en:'指南', zh:'指南' })
  expect(guide.url).toBe('/news/guide')
  expect(guide.category).toBe('product')
  const report = graph.nodes.find(node=>node.id==='file:report.pdf')!
  expect(report).toMatchObject({ kind:'file', filename:'report.pdf', mime:'application/pdf', size:400, url:'/api/media/file/report.pdf', title:{ en:'年度报告', zh:'年度报告' } })
  expect(graph.nodes.find(node=>node.id==='post:intro')?.excerpt).toEqual({ en:'Intro summary', zh:'介绍摘要' })
})

test('knowledge graph handles an empty site',async()=>{
  const empty = { find: async () => ({ docs: [] }) } as unknown as Payload
  expect(await knowledgeGraph(empty)).toEqual({ nodes:[], edges:[], postCount:0, fileCount:0 })
})
