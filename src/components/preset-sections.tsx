'use client'

import { RichText } from '@payloadcms/richtext-lexical/react'
import type { PageContent } from '@/lib/preset-pages'
import { CodeSnippet } from './ui/code-snippet'

export function PresetSections({ page, guide = false }: { page: PageContent; guide?: boolean }) {
  return page.layout?.map((block, index) => {
    const content = block.blockType === 'richContent' && block.content
    const body = content ? <RichText data={content} converters={({defaultConverters}) => ({
      ...defaultConverters,
      paragraph: ({ node, nodesToJSX }) => {
        const first = node.children[0]
        if (node.children.length === 1 && first && 'format' in first && first.format === 16 && 'text' in first && typeof first.text === 'string') {
          return <CodeSnippet command={first.text} />
        }
        return <p>{nodesToJSX({ nodes: node.children })}</p>
      },
    })}/> : block.blockType === 'hero' ? <><h2>{block.headline}</h2><p>{block.subheadline}</p></> :
      block.blockType === 'stickyStage' ? <><h2>{block.heading}</h2><p>{block.caption}</p></> : null
    if (!body) return null
    return guide ? <section key={block.id || index}
      className="border-t border-[var(--line)] py-8 [&_h2]:text-2xl [&_h2]:font-medium [&_p]:mt-4 [&_p]:leading-8">
      <small className="font-mono text-[var(--accent)]">{String(index+1).padStart(2,'0')}</small>
      {body}
    </section> : <article key={block.id || index}>{body}</article>
  })
}
