'use client'

import { isAdminLink } from '@/lib/admin-links'
import { Playground } from '../products/playground'
import { ProductPreview } from '../products/product-preview'
import { TerminalArt } from '../products/hero-art'
import '../products/product-pages.css'
import { CustomSections } from '@/components/custom-sections'
import { useOptions } from '@/components/site-options'
import { ProductTour, type ProductKind } from '../products/product-tour'
import { CodeSnippet } from '../ui/code-snippet'
import Link from 'next/link'
import { AllProducts } from './all-products'
import { ArrowUpRight } from 'lucide-react'
import { ChangelogView } from '@/components/changelog-view'
import type { ChangelogEntry } from '@/lib/changelog-parser'

export interface ProductAction {
  href: string
  label: string
  external?: boolean
}

export interface ProductPoint {
  title: string
  body: string
}

export interface ProductChangelog {
  heading: string
  intro?: string
  entries: ChangelogEntry[]
  sourceUrl: string
  linkBase: string
  repositoryUrl: string
  viewAllLabel: string
}

export type ProductBlock =
  | { kind: 'prose'; heading: string; body: string }
  | { kind: 'grid'; heading: string; intro?: string; items: ProductPoint[] }
  | { kind: 'code'; heading: string; intro?: string; samples: Array<{ caption?: string; code: string }> }
  | { kind: 'links'; heading: string; intro?: string; items: ProductAction[] }

function ActionLink({ action, solid }: { action: ProductAction; solid?: boolean }) {
  const { s } = useOptions()
  if (s.hideAdminEntry && isAdminLink(action.href)) return null
  const className = solid
    ? 'inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-2.5 text-sm font-medium text-[var(--surface)] hover:opacity-80'
    : 'inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--line)] px-6 py-2.5 text-sm font-medium hover:bg-[var(--panel)]'
  const inner = (
    <>
      <span>{action.label}</span>
      {action.external ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : null}
    </>
  )
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    )
  }
  return (
    <Link href={action.href} className={className}>
      {inner}
    </Link>
  )
}

export function ProductShell({
  title,
  lede,
  kind,
  actions,
  example,
  blocks,
  changelog,
}: {
  title: string
  lede: string
  kind: ProductKind
  actions: ProductAction[]
  example: { heading: string; steps: ProductPoint[] }
  blocks: ProductBlock[]
  changelog?: ProductChangelog
}) {
  const { s, copy } = useOptions()
  return (
    <main data-landing={kind}>
      <section className="product-intro">
        {kind === 'cli' && <TerminalArt />}
        <div className="product-lead">
          <AllProducts />

          <h1 lang="en">
            {title}
          </h1>
          <p>{copy(`${kind}Intro`) || lede}</p>

          <div className="product-actions">
            {actions.map((action, index) => (
              <ActionLink key={action.href + action.label} action={index ? action : {
                ...action, label: copy(`${kind}Action`) || action.label,
                href: s[`${kind}Url`] || action.href,
                external: s[`${kind}Url`] ? s[`${kind}Url`]?.startsWith('https:') : action.external,
              }} solid={index === 0} />
            ))}
          </div>
        </div>
        {kind !== 'cli' && <ProductPreview kind={kind} />}
      </section>
      <section className="product-tour-wrap">
        <ProductTour kind={kind} {...example} />
      </section>

      <Playground kind={kind} />
      <CustomSections target={kind} />
      {blocks.map((block) => {
        if (block.kind === 'prose') {
          return (
            <section
              key={block.heading}
              className="mx-auto max-w-[1180px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20"
            >
              <h2 className="max-w-3xl text-[clamp(28px,4vw,44px)] font-medium leading-[1.1] dp-display">
                {block.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--dim)] sm:text-lg">{block.body}</p>
            </section>
          )
        }
        if (block.kind === 'grid') {
          return (
            <section
              key={block.heading}
              className="mx-auto max-w-[1180px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20"
            >
              <h2 className="max-w-3xl text-[clamp(28px,4vw,44px)] font-medium leading-[1.1] dp-display">
                {block.heading}
              </h2>
              {block.intro ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--dim)]">{block.intro}</p>
              ) : null}
              <div className="feature-grid mt-8 grid gap-5 sm:grid-cols-2">
                {block.items.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                    <h3 className="text-lg font-medium tracking-normal">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>
          )
        }
        if (block.kind === 'code') {
          return (
            <section id="start"
              key={block.heading}
              className="mx-auto max-w-[1180px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20"
            >
              <h2 className="max-w-3xl text-[clamp(28px,4vw,44px)] font-medium leading-[1.1] dp-display">
                {block.heading}
              </h2>
              {block.intro ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--dim)]">{block.intro}</p>
              ) : null}
              <div className="mt-6 max-w-3xl">
                {block.samples.map((sample) => (
                  <div key={sample.code}>
                    {sample.caption ? (
                      <p className="mt-5 text-sm text-[var(--dim)]">{sample.caption}</p>
                    ) : null}
                    <CodeSnippet command={sample.code} />
                  </div>
                ))}
              </div>
            </section>
          )
        }
        return (
          <section
            key={block.heading}
            className="mx-auto max-w-[1180px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20"
          >
            <h2 className="text-[clamp(28px,4vw,44px)] font-medium leading-[1.1] dp-display">
              {block.heading}
            </h2>
            {block.intro ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--dim)]">{block.intro}</p>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              {block.items.map((item) => (
                <ActionLink key={item.href + item.label} action={item} />
              ))}
            </div>
          </section>
        )
      })}
      {changelog ? (
        <section
          id="changelog"
          className="mx-auto max-w-[1180px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20"
        >
          <h2 className="max-w-3xl text-[clamp(28px,4vw,44px)] font-medium leading-[1.1] dp-display">
            {changelog.heading}
          </h2>
          {changelog.intro ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--dim)] sm:text-lg">
              {changelog.intro}
            </p>
          ) : null}
          <div className="mt-5 mb-6 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={changelog.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
            >
              <span>{changelog.viewAllLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="max-w-3xl">
            <ChangelogView
              initialEntries={changelog.entries}
              latestOnly
              sourceUrl={changelog.sourceUrl}
              linkBase={changelog.linkBase}
            />
          </div>
        </section>
      ) : null}
    </main>
  )
}
