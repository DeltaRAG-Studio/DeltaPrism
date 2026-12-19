import { supported } from './types'
import { createHash } from 'node:crypto'
import { basename } from 'node:path'
import { parse } from 'yaml'
import { fileTypeFromBuffer } from 'file-type'

export class VaultError extends Error {}
export const limit = 64 * 1024 * 1024
export type Files = Map<string,Buffer>
export const hash = (value:string|Buffer) => createHash('sha256').update(value).digest('hex')

export function validPath(raw:string) {
  const name=raw.normalize('NFC')
  const parts=name.split('/')
  if (!name || name.length>750 || /[\\:\x00-\x1f]/.test(name) ||
    parts.some(x=>!x || x==='.' || x==='..')) throw new VaultError('路径不安全或无效')
  return name
}
export function include(path:string) {
  return supported.test(path) && !path.split('/').some(s=>s.startsWith('.') || s==='__MACOSX')
}
export function put(files:Files,path:string,bytes:Buffer) {
  const name=validPath(path)
  if (!include(name)) return
  if (files.has(name)) throw new VaultError('重复路径 '+name)
  if (files.size>=2000 || (/\.md$/i.test(name) && bytes.length>2*1024*1024)) throw new VaultError('最多 2000 个文件，每篇笔记不超过 2 MB')
  files.set(name,bytes)
}

function strings(input:unknown) {
  return [input].flat().filter((s):s is string=>typeof s==='string' && !!s.trim())
}
function utf8(bytes:Buffer,path:string) {
  try { return new TextDecoder('utf-8',{fatal:true}).decode(bytes) }
  catch { throw new VaultError(path+' 需要 UTF-8 编码') }
}
export function parseNote(path:string,bytes:Buffer) {
  const raw=utf8(bytes,path).replace(/\r\n/g,'\n')
  const front=raw.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/)
  let meta
  try { meta=front ? parse(front[1],{maxAliasCount:30}) || {} : {} }
  catch { throw new VaultError(path+' 的 YAML 格式错误') }
  if (typeof meta!=='object' || Array.isArray(meta)) throw new VaultError(path+' 的 YAML 需要键值对')
  const extra=Object.fromEntries(Object.entries(meta).filter(([key])=>
    !['title','aliases','alias','tags','description','lang','slug'].includes(key)))
  const vaultMeta=Object.keys(extra).length ? JSON.stringify(extra) : ''
  const markdown=raw.slice(front?.[0].length || 0)
  const title=strings(meta.title)[0] || basename(path).replace(/\.md$/i,'')
  const aliases=strings(meta.aliases ?? meta.alias)
  const declared=strings(meta.slug)[0]
  const fromName=basename(path).replace(/\.md$/i,'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)
  const slug=declared && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(declared)
    ? declared.toLowerCase()
    : fromName || 'note-'+hash(path.normalize('NFC')).slice(0,20)
  const locale=meta.lang==='zh-CN' || (!meta.lang && /[\u4e00-\u9fff]/.test(title+markdown)) ? 'zh-CN' as const : 'en' as const
  return {locale, explicit:!!meta.lang, data:{vaultMeta,slug,title,aliases,markdown,vaultPath:path,tags:strings(meta.tags),excerpt:strings(meta.description)[0] || ''}}
}
export async function uploadFile(path:string,bytes:Buffer) {
  const name=basename(path)
  const ext=name.split('.').pop()!.toLowerCase()
  let mimetype:string
  if (ext==='txt' || ext==='csv') {
    utf8(bytes,path)
    mimetype=ext==='csv' ? 'text/csv' : 'text/plain'
  } else {
    const type=await fileTypeFromBuffer(bytes).catch(()=>undefined)
    if (!type || type.ext!==(ext==='jpeg'?'jpg':ext) ||
      !/^(image|audio|video)\/|^application\/(zip|pdf)$/.test(type.mime)) throw new VaultError('文件格式与扩展名不符 '+path)
    mimetype=type.mime
  }
  return {name,data:bytes,size:bytes.length,mimetype}
}
