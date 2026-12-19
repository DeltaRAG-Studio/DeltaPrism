import { LocalizedPageTitle } from '@/components/localized-page-title'
import type { Locale } from '@/lib/i18n'
import { pages, settings } from '@/lib/public-content'
import { isAdminLink } from '@/lib/admin-links'
import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { presetPath } from '@/config/preset-pages'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { Sticky3DStage } from '@/components/landing/sticky-3d-stage'
import { homeTitle } from '@/lib/site-metadata'
import { demo } from '@/lib/preset'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = (await pages()).find(item => item.slug === slug)
  if (!page) return {}
  const site = homeTitle(await settings(), 'en', demo)
  return {
    title: page.title.en + ' — ' + site,
    description: page.description.en || undefined,
    alternates: { canonical: '/p/' + slug },
    openGraph: { title: page.title.en, description: page.description.en || undefined, url: '/p/' + slug },
  }
}

type PageBlock =
  | {
      blockType: 'hero'
      id?: string
      headline?: string
      subheadline?: string
      primaryLabel?: string
      primaryHref?: string
      secondaryLabel?: string
      secondaryHref?: string
    }
  | {
      blockType: 'stickyStage'
      id?: string
      eyebrow?: string
      heading?: string
      stat?: string
      caption?: string
    }
  | {
      blockType: 'richContent'
      content?: React.ComponentProps<typeof RichText>['data']
      id?: string
    }

export default async function DynamicLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const path = demo && presetPath(slug)
  if (path) redirect(path)
  const { hideAdminEntry } = await settings()
  let titles: Partial<Record<Locale,string>> = {}
  let pageDoc: { title?: string; description?: string; layout?: PageBlock[] } | null = null

  if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('build:build')) {
    try {
      const [{ getPayload }, { default: config }] = await Promise.all([
        import('payload'),
        import('@payload-config'),
      ])
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug }, _status: { equals: 'published' } },
        limit: 1,
      })
      const page = res.docs[0]
      if (page) {
        const localized = await payload.findByID({ collection:'pages', id:page.id, locale:'all', select:{ title:true } })
        if (typeof localized.title === 'object' && localized.title) titles = localized.title as Partial<Record<Locale,string>>
      }
      pageDoc = (res.docs[0] as { title?: string; description?: string; layout?: PageBlock[] } | undefined) ?? null
    } catch {
      pageDoc = null
    }
  }

  if (!pageDoc) notFound()

  return (
    <main className="overflow-x-clip">
      <LocalizedPageTitle titles={titles}/>
      {!pageDoc.layout?.some(block => block.blockType === 'hero') && (
        <header className="mx-auto w-[min(90%,760px)] pt-16">
          <h1 className="text-5xl font-medium dp-title">{pageDoc.title}</h1>
          {pageDoc.description && <p className="mt-5 text-xl text-[var(--dim)]">{pageDoc.description}</p>}
        </header>
      )}
      {(pageDoc.layout || []).map((block, idx) => {
        if (block.blockType === 'hero') {
          return (
            <section key={block.id || idx} className="mx-auto max-w-4xl px-6 py-24 text-center">
              <h1 className="text-[clamp(44px,7vw,92px)] font-medium dp-display">
                {block.headline || pageDoc?.title}
              </h1>
              {block.subheadline && (
                <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-[var(--dim)]">
                  {block.subheadline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                {block.primaryLabel && block.primaryHref && (!hideAdminEntry || !isAdminLink(block.primaryHref)) && (
                  <Link
                    href={block.primaryHref}
                    className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--surface)]"
                  >
                    {block.primaryLabel}
                  </Link>
                )}
                {block.secondaryLabel && block.secondaryHref && (!hideAdminEntry || !isAdminLink(block.secondaryHref)) && (
                  <Link
                    href={block.secondaryHref}
                    className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium"
                  >
                    {block.secondaryLabel}
                  </Link>
                )}
              </div>
            </section>
          )
        }
        if (block.blockType === 'stickyStage') {
          return (
            <section key={block.id || idx} className="mx-auto w-[min(90%,760px)] py-16">
              {block.eyebrow && <small className="text-sm text-[var(--dim)]">{block.eyebrow}</small>}
              {block.heading && (
                <h2 className="mt-4 text-[clamp(34px,5vw,64px)] font-medium dp-display">
                  {block.heading}
                </h2>
              )}
              <Sticky3DStage />
            </section>
          )
        }
        if (block.blockType === 'richContent' && block.content) {
          return (
            <article key={block.id || idx} className="mx-auto w-[min(90%,760px)] py-12 text-lg leading-relaxed [overflow-wrap:anywhere] [&_a]:underline [&_h2]:text-3xl [&_h3]:text-2xl [&_p]:my-4 [&_ol]:list-decimal [&_ul]:list-disc">
              <RichText data={block.content} />
            </article>
          )
        }
        return null
      })}
    </main>
  )
}
