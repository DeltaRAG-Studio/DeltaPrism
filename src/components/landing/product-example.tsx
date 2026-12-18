'use client'

import { useState } from 'react'
import { useSite } from '../theme-provider'
import type { ProductPoint } from './product-shell'

export function ProductExample({ heading, steps }: { heading: string; steps: ProductPoint[] }) {
  const [index, setIndex] = useState(0)
  const { locale } = useSite()
  return (
    <section className="mx-auto max-w-[1100px] px-4 pb-16 sm:px-6">
      <div className="rounded-3xl bg-[var(--panel)] p-6 sm:p-10">
        <h2 className="text-2xl font-medium dp-title sm:text-4xl">{heading}</h2>
        <div className="mt-7 flex flex-wrap gap-2">
          {steps.map(({ title }, i) => (
            <button type="button" key={title} aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="min-h-11 rounded-full border border-[var(--line)] px-5 text-sm transition-colors hover:border-[var(--accent)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--surface)]">
              {title}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-6 max-w-2xl text-lg leading-relaxed [overflow-wrap:anywhere]">
          {steps[index].body}
        </p>
        <button type="button" className="mt-5 min-h-11 text-sm font-medium text-[var(--accent)]"
          onClick={() => setIndex((index + 1) % steps.length)}>
          {index === steps.length - 1
            ? (locale.startsWith('zh') ? '重新查看' : 'Start over')
            : (locale.startsWith('zh') ? '下一步 →' : 'Next step →')}
        </button>
      </div>
    </section>
  )
}
