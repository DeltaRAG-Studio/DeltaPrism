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
