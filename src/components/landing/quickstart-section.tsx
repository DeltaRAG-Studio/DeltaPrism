'use client'

import { CodeSnippet } from '../ui/code-snippet'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useSite } from '@/components/theme-provider'
import { ChangelogView } from '@/components/changelog-view'
import type { ChangelogEntry } from '@/lib/changelog-parser'

export function QuickstartSection({ changelogEntries }: { changelogEntries: ChangelogEntry[] }) {
  const { locale, t } = useSite()
  const docsHref = `https://github.com/Deltropy/DeltaRAG-Studio/blob/main/README${locale === 'en' ? '' : `.${locale}`}.md`

  return (
    <>
      <section
        id="start"
        className="mx-auto w-[min(90%,760px)] border-b border-[var(--line)] py-16 sm:py-24"
      >
        <small className="text-sm text-[var(--dim)]">03 &nbsp; / &nbsp; {t.start}</small>
        <h2 className="mt-5 text-[clamp(34px,5vw,66px)] font-medium dp-display">
          {t.run}
        </h2>
        <p className="my-6 text-lg leading-relaxed">{t.setup}</p>
        <CodeSnippet command="docker run -d --name deltarag -p 127.0.0.1:18080:8080 -v deltarag_data:/app/data ghcr.io/deltarag-studio/deltarag:latest" />
        <p className="my-6 text-lg leading-relaxed">{t.token}</p>
        <CodeSnippet command="docker exec deltarag cat /app/data/.bootstrap-token" />

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <a
            href="http://localhost:18080"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-[15px] font-medium text-[var(--surface)] transition-opacity hover:opacity-80"
          >
            <span>DeltaRAG Studio</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={docsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] hover:underline"
          >
            <span>{t.docs}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        id="changelog"
        className="mx-auto w-[min(90%,760px)] border-b border-[var(--line)] py-16 sm:py-24"
      >
        <small className="text-sm text-[var(--dim)]">04 &nbsp; / &nbsp; DeltaRAG Studio</small>
        <h2 className="mt-5 text-[clamp(34px,5vw,66px)] font-medium dp-display">
          {t.changelog}
        </h2>
        <div className="mt-5 mb-6 flex flex-wrap items-center gap-4 text-sm">
          <Link href="/changelog" className="font-medium text-[var(--accent)] hover:underline">
            {t.allVersions}
          </Link>
        </div>
        <ChangelogView initialEntries={changelogEntries} latestOnly />
      </section>
    </>
  )
}
