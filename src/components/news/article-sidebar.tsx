'use client'

import { useEffect, useState, type RefObject } from 'react'
import type { EditorialPost } from '@/lib/content/posts'

type Heading = { id: string; label: string; level: number }

export function ArticleSidebar({ content, post, zh }: {
  content: RefObject<HTMLDivElement | null>
  post: EditorialPost
  zh: boolean
}) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState('')
  useEffect(() => {
    const root = content.current
    if (!root) return
    let nodes: HTMLElement[] = []
    function highlight() {
      const current = nodes.filter(node => node.getBoundingClientRect().top <= 110).at(-1)
      setActive(current?.id || nodes[0]?.id || '')
    }
    function collect() {
      nodes = Array.from(root!.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6'))
      const used = new Set<string>()
      setHeadings(nodes.map((node,index) => {
        let id = node.id || 'section-'+(index+1)
        while (used.has(id)) id += '-next'
        used.add(id)
        node.id = id
        node.style.scrollMarginTop = '80px'
        return {id,label:node.innerText,level:Number(node.tagName[1])}
      }))
      highlight()
    }
    collect()
    const observer = new MutationObserver(collect)
    observer.observe(root,{childList:true,subtree:true,characterData:true})
    window.addEventListener('scroll',highlight,{passive:true})
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll',highlight)
    }
  },[content,post.slug,zh])

  const base = Math.min(...headings.map(item=>item.level))
  const title = zh ? '目录' : 'Contents'
  const links = <nav aria-label={title} className="mt-4 grid gap-3 text-sm">
    {headings.map(item => <a key={item.id} href={'#'+encodeURIComponent(item.id)}
      style={{paddingInlineStart:Math.min(3,item.level-base)*12}}
      aria-current={active === item.id ? 'location' : undefined}
      className="text-[var(--dim)] hover:text-[var(--accent)] aria-[current=location]:text-[var(--accent)]">
      {item.label}
    </a>)}
  </nav>
  return <aside data-lenis-prevent className="min-w-0 space-y-7 [overflow-wrap:anywhere] lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
    <div>
      <h2 className="mb-4 text-sm text-[var(--dim)]">{zh ? '作者' : post.authors && post.authors.length>1 ? 'Authors' : 'Author'}</h2>
      {post.authors?.length ? post.authors.map(person =>
        <div key={person.id} className="mb-4 flex items-center gap-3">
          {person.photo && <img alt="" src={person.photo} className="size-10 rounded-full object-cover"/>}
          <div>{person.listed ? <a className="hover:underline" href={'/organization/members#member-'+person.id}>{person.name}</a> : person.name}
            <p className="text-sm text-[var(--dim)]">{person.position}</p>
          </div>
        </div>) : post.author}
    </div>
    {!!headings.length && <>
      <div className="hidden border-t border-[var(--line)] pt-6 lg:block">{title}{links}</div>
      <details className="lg:hidden"><summary>{title}</summary>{links}</details>
    </>}
  </aside>
}
