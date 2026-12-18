import { anchor } from './anchor'
import { unified } from 'unified'
import parse from 'remark-parse'
import math from 'remark-math'
import gfm from 'remark-gfm'
import { visit, SKIP } from 'unist-util-visit'
import type { RootContent } from 'mdast'

export interface VaultItem {
  path: string
  aliases: string[]
  url: string
  slug?: string
  mime?: string
  alt?: string
}
export interface VaultReference {
  from: number
  to: number
  target: string
  label: string
  embed: boolean
}

const parser = unified().use(parse).use(math).use(gfm)
function decode(s: string) {
  try { return decodeURIComponent(s) } catch { return s }
}
function normalize(s: string) {
  return s.trim().normalize('NFC').replace(/\.md$/i,'').toLowerCase()
}
export function vaultIndex(items: VaultItem[]) {
  const paths = new Map<string,VaultItem|null>()
  const names = new Map<string,VaultItem|null>()
  function add(map: typeof paths, key: string, item: VaultItem) {
    const k = normalize(key)
    if (k) map.set(k, map.has(k) && map.get(k) !== item ? null : item)
  }
  for (const item of items) {
    add(paths,item.path,item)
    const parts = item.path.split('/')
    for (let i=0;i<parts.length;i++) add(names,parts.slice(i).join('/'),item)
    for (const name of item.aliases) add(names,name,item)
  }
  return (source:string, target:string) => {
    const [file] = target.split('#',2).map(decode)
    if (!file) return paths.get(normalize(source))
    const local = source.split('/').slice(0,-1)
    for (const part of file.split('/')) {
      if (part === '..') local.pop()
      else if (part && part !== '.') local.push(part)
    }
    const direct = normalize(file.replace(/^\//,''))
    const relative = normalize(local.join('/'))
    const keys = file.includes('/') ? [direct,relative] : [relative,direct]
    for (const key of keys) if (paths.has(key)) return paths.get(key)
    return names.get(direct)
  }
}

export function references(source:string) {
  const refs:VaultReference[] = []
  if (!source.includes('[')) return refs
  visit(parser.parse(source), node => {
    const start = node.position?.start.offset
    const end = node.position?.end.offset
    if (start == null || end == null) return
    if (node.type==='link' || node.type==='image') {
      if (!/^(?:[a-z]+:|\/)/i.test(node.url)) refs.push({
        from:start,to:end,target:node.url,embed:node.type==='image',
        label:node.type==='image' ? node.alt || '' : plain(node),
      })
      return SKIP
    }
    if (node.type!=='text') return
    const raw = source.slice(start,end)
    for (const match of raw.matchAll(/(?<![\\!])(!?)\[\[([^\[\]\n]+)\]\]/g)) {
      const [target,label=''] = match[2].replace(/\\\|/g,'|').split('|',2)
      const from = start + match.index
      refs.push({from,to:from+match[0].length,target:target.trim(),label,embed:!!match[1]})
    }
  })
  return refs
}

function plain(node:RootContent):string {
  return 'value' in node ? node.value : 'children' in node ? node.children.map(plain).join('') : ''
}

export function resolveMarkdown(source:string, current:string, resolve:ReturnType<typeof vaultIndex>,
  onLink:(item:VaultItem, url:string, embed:boolean)=>void) {
  let output='', cursor=0
  for (const ref of references(source)) {
    const item = resolve(current,ref.target)
    if (!item) continue
    const [file,fragment] = ref.target.split('#',2)
    const hash = fragment ? '#' + (item.slug ? encodeURIComponent(anchor(decode(fragment))) :
      /^page=\d+$/.test(fragment) ? fragment : encodeURIComponent(fragment)) : ''
    const url = item.url + hash
    onLink(item,url,ref.embed)
    const label = (ref.label || item.alt || decode(file).split('/').pop()?.replace(/\.md$/i,'') || fragment || item.path)
      .replace(/[\\[\]]/g,'\\$&').replace(/[\r\n]/g,' ')
    output += source.slice(cursor,ref.from) + (ref.embed ? '!' : '') + '[' + label + '](<' + url.replace(/[<>\s]/g,encodeURIComponent) + '>)'
    cursor = ref.to
  }
  return output + source.slice(cursor)
}

// Use plain text for note previews so cyclic embeds cannot recurse.
export function preview(source:string, hash:string) {
  const section = hash ? decode(hash) : ''
  const parts:string[]=[]
  let level=section ? 0 : 7
  for (const node of parser.parse(source).children) {
    const value = plain(node).trim()
    if (!value) continue
    const block = value.match(/(?:^|\s)\^([\w-]+)$/)
    if (block && anchor(block[1])===section) return value.slice(0,-block[0].length).slice(0,320)
    if (node.type==='heading') {
      if (node.depth<=level && section) break
      if (anchor(value)===section) level=node.depth
    } else if (level && node.type==='paragraph') {
      parts.push(value.replace(/\s+\^[\w-]+$/,''))
      if (parts.join(' ').length>=320) break
    }
  }
  return parts.join(' ').slice(0,320)
}
