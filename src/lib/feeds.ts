import { siteTitle } from './site-metadata'
import { articles, settings } from './public-content'
import { demo, siteUrl } from './preset'
import { getSnapshotChangelog } from './changelog'

function xml(value:string) {
  return value.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replaceAll('&','&amp;')
    .replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}

export async function feed(request:Request,format:'rss'|'atom'|'json') {
  const zh = new URL(request.url).searchParams.get('lang')?.startsWith('zh')
  const lang = zh ? 'zh' : 'en'
  const site = await settings()
  const base = siteUrl(site)
  const self = base+'/'+(format==='json'?'feed.json':format+'.xml')+(zh?'?lang=zh':'')
  const title = siteTitle(site, zh ? 'zh-CN' : 'en', demo)
  const description = site.description || title
  const items = (await articles()).map(p=>({
    url:base+'/news/'+encodeURIComponent(p.slug), title:p.title[lang], text:p.excerpt[lang] || p.title[lang],
    date:new Date(p.issued || p.publishedAt).toISOString(),
    updated:new Date(p.updated || p.publishedAt).toISOString(), tags:p.tags,
  }))
  if (demo) for (const entry of getSnapshotChangelog().filter(e=>e.released && e.date).slice(0,6)) {
    const date = new Date(entry.date!).toISOString()
    items.push({url:base+'/changelog#'+entry.id,title:'DeltaRAG Studio '+entry.id,
      text:entry.bodyHtml.replace(/<[^>]+>/g,' '),date,updated:date,tags:['release']})
  }
  items.sort((a,b)=>b.date.localeCompare(a.date))
  const updated = items.map(i=>i.updated).sort().at(-1) || site.updatedAt || new Date(0).toISOString()
  const headers = {'Cache-Control':'public, max-age=60','Content-Type':'application/'+(format==='json'?'feed+json':format+'+xml')+'; charset=utf-8'}
  if (format==='json') return Response.json({
    version:'https://jsonfeed.org/version/1.1',title,description,home_page_url:base,feed_url:self,language:lang,
    items:items.map(i=>({id:i.url,url:i.url,title:i.title,content_text:i.text,summary:i.text,tags:i.tags,date_published:i.date,date_modified:i.updated})),
  },{headers})
  const atom = format==='atom'
  const entries = items.map(i=>{
    const url = xml(i.url)
    const heading = '<title>'+xml(i.title)+'</title>'
    return atom ?
      `<entry>${heading}<id>${url}</id><link href="${url}"/><published>${i.date}</published><updated>${i.updated}</updated><summary>${xml(i.text)}</summary></entry>` :
      `<item>${heading}<link>${url}</link><guid>${url}</guid><pubDate>${new Date(i.date).toUTCString()}</pubDate><description>${xml(i.text)}</description></item>`
  }).join('\n')
  const content = atom ?
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}"><title>${xml(title)}</title>
     <id>${xml(base)}/</id><author><name>${xml(title)}</name></author><link rel="self" href="${xml(self)}"/>
     <link href="${xml(base)}/"/><updated>${updated}</updated>${entries}</feed>` :
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(title)}</title>
     <link>${xml(base)}/</link><atom:link href="${xml(self)}" rel="self" type="application/rss+xml"/>
     <language>${lang}</language><description>${xml(description)}</description>${entries}</channel></rss>`
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n'+content,{headers})
}
