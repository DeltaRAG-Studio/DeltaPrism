'use client'
import { CustomSections } from '@/components/custom-sections'
import { CodeSnippet } from '@/components/ui/code-snippet'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSite } from '@/components/theme-provider'
import { useOptions } from '@/components/site-options'

type Pair = [string, string]
type Step = [Pair, Pair, string?]
export function Guide({ title, intro, steps }: { title: Pair; intro: Pair; steps: Step[] }) {
  const { locale } = useSite()
  const { groups } = useOptions()
  const zh = locale.startsWith('zh')
  const lang = zh ? 1 : 0
  const path = usePathname()
  const links = groups.find(g => g.id === 'developers')?.items ?? []
  return <main className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[250px_minmax(0,1fr)] lg:py-24">
    <aside className="min-w-0">
      <nav className="flex flex-wrap gap-3 lg:sticky lg:top-28 lg:flex-col lg:gap-5">
        <strong className="w-full">{zh ? '开发者文档' : 'Developer docs'}</strong>
        {links.map(item => <Link key={item.href} href={item.href}
          aria-current={path === item.href ? 'page' : undefined}
          className="text-sm text-[var(--dim)] hover:text-[var(--ink)] aria-[current=page]:text-[var(--accent)]">
          {item.label[zh ? 'zh' : 'en']}
        </Link>)}
      </nav>
    </aside>
    <article className="min-w-0">
      <h1 className="dp-display text-balance text-4xl font-medium sm:text-6xl">{title[lang]}</h1>
      <p className="mt-6 mb-12 text-xl leading-relaxed text-[var(--dim)]">{intro[lang]}</p>
      {steps.map(([heading, body, code], i) => <section key={heading[0]} className="border-t border-[var(--line)] py-8">
        <h2 className="text-2xl font-medium"><span className="mr-4 font-mono text-lg text-[var(--accent)]">0{i+1}</span>{heading[lang]}</h2>
        <p className="mt-4 leading-8">{body[lang]}</p>
        {code && <CodeSnippet command={code} />}
      </section>)}
    <CustomSections target={path.slice(1)} />
      </article>
  </main>
}
