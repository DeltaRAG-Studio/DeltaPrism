'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useSite } from '@/components/theme-provider'
import { STUDY_GROUP_LABELS, type StudyData, type StudyGroupKey } from '@/lib/content/studies-meta'

const GROUP_ORDER: StudyGroupKey[] = ['maintenance', 'retrieval', 'historyGroup', 'evidenceGroup']

export function HubView({ studies }: { studies: StudyData[] }) {
  const { locale, t } = useSite()
  const groupLabels = STUDY_GROUP_LABELS[locale]

  return (
    <main className="mx-auto my-12 w-[min(90%,960px)] sm:my-20">
      <small className="text-sm text-[var(--dim)]">DeltaRAG Studio · 2026</small>
      <h1 className="mt-3 mb-12 text-[clamp(40px,7vw,84px)] font-medium dp-display">
        {t.hub}
      </h1>

      {GROUP_ORDER.map((groupKey) => {
        const items = studies.filter((s) => s.group === groupKey)
        return (
          <section
            key={groupKey}
            className="grid gap-x-[5%] border-t border-[var(--line)] py-7 md:grid-cols-[30%_1fr]"
          >
            <h2 className="my-3 text-[clamp(21px,2.4vw,29px)] font-medium leading-snug dp-title">
              {groupLabels[groupKey]}
            </h2>
            <div>
              {items.map((study) => (
                <Link
                  key={study.slug}
                  href={`/experiments/${study.slug}`}
                  className="group grid grid-cols-[68px_1fr_18px] items-center gap-3 py-4 text-lg transition-colors hover:text-[var(--accent)]"
                >
                  <small className="text-sm text-[var(--dim)]">{study.code}</small>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    {study.titles[locale]}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </main>
  )
}
