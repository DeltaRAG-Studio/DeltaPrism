import { expect,test } from 'vitest'
import type { Payload } from 'payload'
import type { EditorialPost } from '../../src/lib/content/posts'
import { vaultBody } from '../../src/lib/content/vault-body'

const notes = [
  {
    slug: 'intro', vaultPath: 'Notes/Intro.md', aliases: [], title: { en: 'Intro', 'zh-CN': '介绍' },
    markdown: { en: 'See [[Guide|the guide]].', 'zh-CN': '这是介绍，详见 [[Guide|指南]]。' },
  },
  {
    slug: 'guide', vaultPath: 'Notes/Guide.md', aliases: ['Handbook'], title: { en: 'Guide', 'zh-CN': '指南' },
    markdown: {
      en: 'See [[Intro]] for context.',
      'zh-CN': '# 指南\n\n下载附件 ![[files/report.pdf|年度报告]] 和 [手册](files/manual.txt)。也可以直接 [查看](/api/media/file/guide.csv)。\n\n另见 [[Intro]]。\n\n![[Intro]]',
    },
  },
]
const media = [
  { filename: 'report.pdf', url: '/api/media/file/report.pdf', mimeType: 'application/pdf', alt: 'Report PDF', filesize: 2048, vaultPath: 'files/report.pdf' },
  { filename: 'manual.txt', url: '/api/media/file/manual.txt', mimeType: 'text/plain', alt: 'Manual', filesize: 120, vaultPath: 'files/manual.txt' },
  { filename: 'guide.csv', url: '/api/media/file/guide.csv', mimeType: 'text/csv', alt: 'Guide CSV', filesize: 64, vaultPath: null },
]
const client = {
  find: async ({ collection }: { collection: string }) => collection === 'posts' ? { docs: notes } : { docs: media },
} as unknown as Payload
const posts = [
  { slug: 'intro', title: { en: 'Intro', zh: '介绍' }, excerpt: { en: 'Intro summary', zh: '介绍摘要' } },
  { slug: 'guide', title: { en: 'Guide', zh: '指南' }, excerpt: { en: 'Guide summary', zh: '指南摘要' } },
] as unknown as EditorialPost[]

test('vaultBody resolves wikilinks, file references and outgoing links',async()=>{
  const result = await vaultBody(client,'guide',posts)
  const markdown = result.markdown['zh-CN'] || ''
  expect(markdown).toContain('![年度报告](</api/media/file/report.pdf>)')
  expect(markdown).toContain('[手册](</api/media/file/manual.txt>)')
  expect(markdown).toContain('[查看](</api/media/file/guide.csv>)')
  expect(markdown).toContain('[Intro](</news/intro>)')
  expect(markdown).toContain('![Intro](</news/intro>)')
  expect(result.links.map(link=>link.slug)).toEqual(['intro'])
  const report = result.embeds.find(item=>item.url==='/api/media/file/report.pdf')
  expect(report).toEqual({
    url:'/api/media/file/report.pdf', mime:'application/pdf', alt:'Report PDF',
    filename:'report.pdf', size:2048, excerpt:undefined,
  })
  const manual = result.embeds.find(item=>item.url==='/api/media/file/manual.txt')
  expect(manual).toMatchObject({ mime:'text/plain', filename:'manual.txt', size:120 })
  const csv = result.embeds.find(item=>item.url==='/api/media/file/guide.csv')
  expect(csv).toMatchObject({ mime:'text/csv', filename:'guide.csv', size:64 })
  const note = result.embeds.find(item=>item.url==='/news/intro')
  expect(note?.excerpt).toEqual({ en:'Intro summary', zh:'介绍摘要' })
})

test('vaultBody reports bidirectional links with localized mention excerpts',async()=>{
  const guide = await vaultBody(client,'guide',posts)
  expect(guide.backlinks).toEqual([{
    slug:'intro', title:{ en:'Intro', zh:'介绍' },
    excerpt:{ en:'See the guide.', zh:'这是介绍，详见 指南。' },
  }])
  const intro = await vaultBody(client,'intro',posts)
  expect(intro.markdown['zh-CN']).toContain('[指南](</news/guide>)')
  expect(intro.links.map(link=>link.slug)).toEqual(['guide'])
  expect(intro.backlinks).toEqual([{
    slug:'guide', title:{ en:'Guide', zh:'指南' },
    excerpt:{ en:'See Intro for context.', zh:'另见 Intro。' },
  }])
  expect(intro.embeds).toEqual([])
})
