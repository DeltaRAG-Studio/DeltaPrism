import { mediaDirectory } from '../preset'
import { readFile, stat } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { stringify } from 'yaml'
import type { Payload } from 'payload'
import { hash, limit, validPath, VaultError, type Files } from './files'
import { pack } from './archive'

export type Language='en'|'zh-CN'
type Local=Partial<Record<Language,string|null>>
export interface StoredNote {
  id:number; vaultMeta:string; slug:string; path:string; tags:string[]; aliases:string[]
  title:Local; markdown:Local; excerpt:Local; updatedAt:string; vaultHash?:string|null
}
function field(value:unknown):Local {
  return typeof value==='object' && value!==null ? value as Local : {}
}
export async function records(client:Payload) {
  const [articles,assets]=await Promise.all([
    client.find({collection:'posts',draft:true,locale:'all',pagination:false,depth:0,
      select:{slug:true,title:true,markdown:true,excerpt:true,aliases:true,tags:true,vaultMeta:true,vaultHash:true,vaultPath:true,updatedAt:true}}),
    client.find({collection:'media',pagination:false,depth:0,where:{vaultPath:{exists:true}},
      select:{filename:true,vaultPath:true,vaultHash:true,updatedAt:true}}),
  ])
  const notes:StoredNote[]=articles.docs.map(doc=>({
    id:doc.id,vaultMeta:doc.vaultMeta || '',slug:doc.slug,path:doc.vaultPath || '',tags:doc.tags || [],aliases:doc.aliases || [],
    title:field(doc.title),markdown:field(doc.markdown),excerpt:field(doc.excerpt),
    updatedAt:doc.updatedAt,vaultHash:doc.vaultHash,
  }))
  return {notes,assets:assets.docs}
}
export function local(note:StoredNote,locale:Language) {
  return {
    title:note.title[locale] || '',markdown:note.markdown[locale] || '',excerpt:note.excerpt[locale] || '',
    vaultMeta:note.vaultMeta,tags:note.tags,aliases:note.aliases,
  }
}
export function digest(data:ReturnType<typeof local>) {
  return hash(JSON.stringify([data.title,data.markdown,data.excerpt,data.tags,data.aliases,...(data.vaultMeta?[data.vaultMeta]:[])]))
}
export async function mediaBytes(filename?:string|null) {
  if (!filename || basename(filename)!==filename) throw new VaultError('无效媒体路径')
  const path=join(process.cwd(),mediaDirectory,filename)
  if ((await stat(path)).size>limit) throw new VaultError('附件超过 64 MB')
  return readFile(path)
}
export async function exportVault(client:Payload) {
  const {notes,assets}=await records(client)
  const files:Files=new Map()
  let total=0
  function append(path:string,bytes:Buffer) {
    path=validPath(path)
    total+=bytes.length
    if (files.has(path)) throw new VaultError('存在重名文件 '+path)
    if (total>limit) throw new VaultError('导出超过 64 MB')
    files.set(path,bytes)
  }
  for (const note of notes) {
    if (!note.path) continue
    const locale=note.vaultHash?.startsWith('zh-CN:') || (!note.markdown.en && note.markdown['zh-CN']) ? 'zh-CN' : 'en'
    const {markdown,title,tags,aliases,excerpt}=local(note,locale)
    const yaml=stringify({...JSON.parse(note.vaultMeta || '{}'),title,lang:locale,tags,aliases,description:excerpt})
    append(note.path,Buffer.from('---\n'+yaml+'---\n'+markdown))
  }
  for (const media of assets) if (media.vaultPath) append(media.vaultPath,await mediaBytes(media.filename))
  if (!files.size) throw new VaultError('尚无带 Vault 路径的内容')
  return pack(files)
}
