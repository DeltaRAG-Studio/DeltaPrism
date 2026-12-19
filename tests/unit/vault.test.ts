import { expect,test } from 'vitest'
import { references,resolveMarkdown,vaultIndex } from '../../src/lib/content/vault'

const lookup = vaultIndex([
  {path:'组/A.md',slug:'a',aliases:['Alpha'],url:'/news/a'},
  {path:'组/B.md',slug:'b',aliases:['Beta'],url:'/news/b'},
  {path:'另一组/B.md',slug:'c',aliases:[],url:'/news/c'},
  {path:'图表/Flow A.png',aliases:[],url:'/media/a.png'},
])
test('local notes, aliases, fragments and no arbitrary match',()=>{
  expect(lookup('root.md','B')).toBeNull()
  const links:string[]=[]
  const md = resolveMarkdown('[[B#标题|下一章]] [[Alpha#^start]] ![[图表/Flow A.png|320]] [图](../图表/Flow%20A.png)','组/A.md',lookup,(_,url)=>links.push(url))
  expect(md).toContain('[下一章](</news/b#note-%E6%A0%87%E9%A2%98>)')
  expect(md).toContain('![320](</media/a.png>)')
  expect(links).toEqual(['/news/b#note-%E6%A0%87%E9%A2%98','/news/a#note-start','/media/a.png','/media/a.png'])
})
test('no links from code, escaped syntax, external links or math',()=>{
  expect(references(['`[[B]]`','\\[[B]]','~~~','[[B]]','~~~','$[[B]]$','[site](https://example.com)'].join('\n'))).toEqual([])
})

test('embedded sections stop at the next heading and support paragraph IDs',async()=>{
  const { preview } = await import('../../src/lib/content/vault')
  const md='## Intro\n\nOne **two**. ^first\n\n## End\n\nThree'
  expect(preview(md,'note-intro')).toBe('One two.')
  expect(preview(md,'note-first')).toBe('One two.')
})

test('root-relative media links resolve by URL and unknown links stay untouched',()=>{
  const withFiles = vaultIndex([
    {path:'Docs/Guide.md',slug:'guide',aliases:[],url:'/news/guide'},
    {path:'Docs/report.pdf',aliases:[],url:'/api/media/file/report.pdf',mime:'application/pdf'},
    {path:'Docs/notes.txt',aliases:[],url:'/api/media/file/notes.txt',mime:'text/plain'},
  ])
  const seen:string[]=[]
  const md = resolveMarkdown(
    '[报告](/api/media/file/report.pdf) [站内](/about) [文章](/news/guide) [外部](https://example.com/a.pdf) [相对](report.pdf)',
    'Docs/Guide.md', withFiles, (item,url,embed)=>seen.push(`${item.path}:${url}:${embed}`))
  expect(md).toContain('[报告](</api/media/file/report.pdf>)')
  expect(md).toContain('[站内](/about)')
  expect(md).toContain('[文章](</news/guide>)')
  expect(md).toContain('[外部](https://example.com/a.pdf)')
  expect(md).toContain('[相对](</api/media/file/report.pdf>)')
  expect(seen).toEqual([
    'Docs/report.pdf:/api/media/file/report.pdf:false',
    'Docs/Guide.md:/news/guide:false',
    'Docs/report.pdf:/api/media/file/report.pdf:false',
  ])
})

test('references include root-relative links only when requested',()=>{
  const source = '[doc](/api/media/file/a.pdf) [cdn](//cdn.example.com/a.pdf) [web](https://example.com)'
  expect(references(source)).toEqual([])
  const refs = references(source, { rootRelative: true })
  expect(refs.map(ref=>ref.target)).toEqual(['/api/media/file/a.pdf'])
})

test('linked mentions keep the surrounding paragraph without markdown noise',async()=>{
  const { mention, references } = await import('../../src/lib/content/vault')
  const source = '前言\n\n这是介绍，详见 [[Guide|指南]] 和 [附录](files/appendix.txt)。\n\n## 下一节\n\n无关内容'
  const ref = references(source).find(item=>item.target==='Guide')!
  expect(mention(source,ref.from,ref.to)).toBe('这是介绍，详见 指南 和 附录。')
  const long = '很长的段落'.repeat(60) + ' [[Guide]] ' + '后续'.repeat(40)
  const longRef = references(long).find(item=>item.target==='Guide')!
  const snippet = mention(long,longRef.from,longRef.to,40)
  expect(snippet.length).toBeLessThanOrEqual(41)
  expect(snippet.endsWith('…')).toBe(true)
  const list = '- First note\n- Second [[Guide|guide]] note\n- Third note'
  const listRef = references(list).find(item=>item.target==='Guide')!
  expect(mention(list,listRef.from,listRef.to)).toBe('Second guide note')
})
