import { expect,test } from 'vitest'
import { gitArchive,pack,unpack } from '../../src/lib/vault/archive'
import { parseNote,put,uploadFile } from '../../src/lib/vault/files'
import { compare } from '../../src/lib/vault/sync'

test('vault ZIP keeps directories, non-ASCII names and binary attachments',async()=>{
  const files=new Map([['子目录/A.md',Buffer.from('![[合照.png]]')],['合照.png',Buffer.from([1,0,12])]])
  const archive=await pack(files)
  expect(await unpack(archive,true)).toEqual(files)
  expect((await unpack(archive,false)).has('Vault/子目录/A.md')).toBe(true)
  await expect(unpack(Buffer.from('no zip'),true)).rejects.toThrow()
})
test('folder ingestion rejects traversal and duplicate Unicode paths',()=>{
  const files=new Map()
  for (const path of ['/etc/a.md','../a.md','x/../a.md','C:\\a.md']) {
    expect(()=>put(files,path,Buffer.alloc(1))).toThrow()
  }
  put(files,'.obsidian/note.md',Buffer.alloc(0))
  expect(files.size).toBe(0)
  put(files,'é.md',Buffer.alloc(0))
  expect(()=>put(files,'e\u0301.md',Buffer.alloc(0))).toThrow()
})
test('Git archives restrict hosts, support refs, and never invoke shell',()=>{
  expect(gitArchive('https://github.com/team/docs.git','feature/docs')).toBe('https://codeload.github.com/team/docs/zip/feature/docs')
  expect(gitArchive('https://gitlab.com/group/notes','v2')).toContain('group%2Fnotes/repository/archive.zip?sha=v2')
  expect(()=>gitArchive('https://localhost/repo/name','')).toThrow()
  expect(()=>gitArchive('https://github.com/a/b','../bad')).toThrow()
})
test('skip unchanged files and protect editor changes',()=>{
  expect(compare('initial','same','same')).toBe('same')
  expect(compare('initial','initial','new')).toBe('update')
  expect(compare('initial','edited','new')).toBe('conflict')
  expect(compare(null,'edited','new')).toBe('conflict')
})
test('preserve extra note fields and reject mismatched media',async()=>{
  const {data}=parseNote('Docs/a.md',Buffer.from('---\nproject: Atlas\naliases: [B]\n---\n[[Book]]'))
  expect(data.markdown).toBe('[[Book]]')
  expect(JSON.parse(data.vaultMeta)).toEqual({project:'Atlas'})
  await expect(uploadFile('a.png',Buffer.from('not PNG'))).rejects.toThrow()
})
test('notes use explicit frontmatter slugs or derive them from filenames',()=>{
  const explicit=parseNote('Docs/Hello World.md',Buffer.from('---\nslug: My-Post\nproject: Atlas\n---\nBody'))
  expect(explicit.data.slug).toBe('my-post')
  expect(explicit.data.vaultMeta).toBe('{"project":"Atlas"}')
  expect(parseNote('Posts/Hello World.md',Buffer.from('Body')).data.slug).toBe('hello-world')
  expect(parseNote('笔记/中文.md',Buffer.from('Body')).data.slug).toMatch(/^note-[0-9a-f]{20}$/)
  expect(parseNote('Posts/bad slug.md',Buffer.from('---\nslug: not valid!\n---\nBody')).data.slug).toBe('bad-slug')
})
