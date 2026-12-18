import type { Payload } from 'payload'
import type { EditorialPost } from './posts'
import { preview, resolveMarkdown, vaultIndex, type VaultItem } from './vault'
import type { Locale } from '../i18n'

type TextMap = Partial<Record<Locale,string|null>>
export async function vaultBody(client:Payload, slug:string, posts:EditorialPost[]) {
  const [{docs:notes},{docs:media}] = await Promise.all([
    client.find({ collection:'posts', depth:0, pagination:false, locale:'all', draft:false,
      where:{ _status:{equals:'published'} }, select:{slug:true, vaultPath:true, aliases:true, markdown:true, title:true} }),
    client.find({ collection:'media', depth:0, pagination:false,
      select:{vaultPath:true,filename:true,url:true,mimeType:true,alt:true} }),
  ])
  const entries = notes.map(note=>({
    slug:note.slug, path:note.vaultPath || note.slug+'.md', url:'/news/'+encodeURIComponent(note.slug),
    aliases:[note.slug,...(note.aliases || []),...Object.values(note.title as unknown as TextMap).filter((t):t is string=>!!t)],
  }))
  const lookup = vaultIndex([...entries,...media.flatMap(m=>m.filename && m.url ? [{
    path:m.vaultPath || m.filename, aliases:[m.filename],url:m.url,mime:m.mimeType || '',alt:m.alt,
  }] : [])])
  const incoming = new Set<string>()
  const embeds = new Map<string,VaultItem>()
  const markdown:TextMap = {}
  for (const [i,note] of notes.entries()) {
    const texts = (note.markdown || {}) as TextMap
    for (const locale of Object.keys(texts) as Locale[]) {
      const source = texts[locale]
      if (!source) continue
      if (note.slug !== slug && (!/\[\[|\]\((?!https?:)/.test(source) || incoming.has(note.slug))) continue
      const result = resolveMarkdown(source,entries[i].path,lookup,(item,url,embed)=>{
        if (note.slug !== slug && item.slug === slug) incoming.add(note.slug)
        if (note.slug === slug && embed) embeds.set(url,item)
      })
      if (note.slug === slug) markdown[locale]=result
    }
  }
  function excerpt(target:string,url:string) {
    const post = posts.find(p=>p.slug===target)
    const source = notes.find(n=>n.slug===target)?.markdown as TextMap | undefined
    const fragment = url.split('#')[1] || ''
    const pick = (locale:'en'|'zh-CN')=>{
      const fallback = post?.excerpt[locale==='en'?'en':'zh']
      if (fallback && !fragment) return fallback
      const md=source?.[locale] || source?.en || source?.['zh-CN'] || ''
      return preview(md,fragment) || fallback || ''
    }
    return {en:pick('en'),zh:pick('zh-CN')}
  }
  return {
    markdown, backlinks: posts.filter(p=>incoming.has(p.slug)).map(({slug,title})=>({slug,title})),
    embeds:Array.from(embeds,([url,item])=>({
      url,mime:item.mime,alt:item.alt,excerpt:item.slug ? excerpt(item.slug,url) : undefined,
    })),
  }
}
