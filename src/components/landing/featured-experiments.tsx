'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useSite } from '@/components/theme-provider'

export function FeaturedExperiments() {
  const { t } = useSite()

  const items = [
    { code: 'Exp 03', title: t.exp3, href: '/experiments/exp3' },
    { code: 'Exp 05', title: t.exp5, href: '/experiments/exp5' },
    { code: 'Exp 09', title: t.exp9, href: '/experiments/exp9' },
    { code: 'Exp 10', title: t.exp10, href: '/experiments/exp10' },
    { code: '00–10', title: t.browse, href: '/experiments', accent: true },
  ]

  return (
    <section
      id="experiments"
      className="mx-auto w-[min(90%,760px)] border-b border-[var(--line)] py-16 sm:py-24"
    >
      <h2 className="mb-10 text-[clamp(34px,5vw,66px)] font-medium dp-display">
        {t.featured}
      </h2>

      <div>
        {items.map((item) => (
          <Link
            key={item.code}
            href={item.href}
            className={`group grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-t border-[var(--line)] py-6 transition-colors hover:text-[var(--accent)] ${
              item.accent
                ? 'text-lg text-[var(--accent)]'
                : 'text-[clamp(20px,3vw,29px)]'
            }`}
          >
            <small className="text-sm text-[var(--dim)]">{item.code}</small>
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              {item.title}
            </span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}
