'use client'
import { CustomSections } from '@/components/custom-sections'
import type { Translations } from '@/lib/preset-pages'
import { PresetSections } from '@/components/preset-sections'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSite } from '@/components/theme-provider'
import { useOptions } from '@/components/site-options'

export function Guide({page}: {page: Translations}) {
  const { locale } = useSite()
  const { groups } = useOptions()
  const zh = locale.startsWith('zh')
  const content = page[locale] || (zh && page['zh-CN']) || page.en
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
      <h1 className="dp-display text-balance text-4xl font-medium sm:text-6xl">{content.title}</h1>
      <p className="mt-6 mb-12 text-xl leading-relaxed text-[var(--dim)]">{content.description}</p>
      <PresetSections page={content} guide/>
      <CustomSections target={path.slice(1)} />
    </article>
  </main>
}
