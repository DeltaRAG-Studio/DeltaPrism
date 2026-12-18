'use client'

import { VaultEmbed, noteAnchors } from './vault-render'
import type { EditorialPost } from '@/lib/content/posts'
import Markdown from 'react-markdown'
import gfm from 'remark-gfm'
import math from 'remark-math'
import katex from 'rehype-katex'
import { useEffect, useState } from 'react'
import { useSite } from '../theme-provider'
import 'katex/dist/katex.min.css'
import './markdown.css'

let serial = 0
function Diagram({ source }: { source: string }) {
  const { resolvedTheme, locale } = useSite()
  const [image, setImage] = useState<string>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    setImage(undefined)
    setFailed(false)
    async function render() {
      if (source.length > 30000 || /%%\s*\{|^\s*---/.test(source)) throw Error('Unsupported diagram options')
      const { default: engine } = await import('mermaid')
      if (!active) return
      engine.initialize({
        startOnLoad: false, securityLevel: 'strict', theme: resolvedTheme === 'dark' ? 'dark' : 'neutral',
      })
      const { svg } = await engine.render('dpChart' + ++serial, source)
      if (active) setImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg))
    }
    render().catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [source, resolvedTheme])
  const zh = locale.startsWith('zh')
  if (image) return <img className="dp-diagram" src={image} alt={zh ? 'Mermaid 图表' : 'Mermaid diagram'} />
  return <>{failed && <span role="alert">{zh ? '图表无法渲染，请检查语法。' : 'Could not render diagram. Check the syntax.'}</span>}
    <code>{source}</code></>
}

export function MarkdownArticle({ source, embeds }: { source: string; embeds?:EditorialPost['embeds'] }) {
  useEffect(()=>{
    if (!location.hash.startsWith('#note-')) return
    try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView() } catch { return }
  },[source])
  return <div className="dp-markdown">
    <Markdown remarkPlugins={[gfm, math, noteAnchors]} rehypePlugins={[[katex,{ trust:false, maxSize: 20, maxExpand: 1000 }]]}
      components={{
        img({src,alt}) { return typeof src === 'string' && src ? <VaultEmbed src={src} alt={alt || ''} embeds={embeds}/> : alt },
        code({ className, children }) {
          return className === 'language-mermaid'
            ? <Diagram source={String(children).trim()} />
            : <code className={className}>{children}</code>
        },
        table({ children }) { return <div className="dp-table"><table>{children}</table></div> },
      }}>
      {source}
    </Markdown>
  </div>
}
