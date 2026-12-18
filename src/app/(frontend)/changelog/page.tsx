import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getSnapshotChangelog } from '@/lib/changelog'
import { ChangelogView } from '@/components/changelog-view'

export default function ChangelogPage() {
  const entries = getSnapshotChangelog()

  return (
    <main className="mx-auto my-12 w-[min(90%,850px)] sm:my-24">
      <h1 className="text-[clamp(40px,6vw,78px)] font-medium dp-display">
        Changelog
      </h1>
      <div className="mt-5 mb-10 flex flex-wrap items-center gap-6 text-sm text-[var(--dim)]">
        <a
          href="https://github.com/Deltropy/DeltaRAG-Studio/blob/main/CHANGELOG.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)] hover:underline"
        >
          <span>GitHub · CHANGELOG.md</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href="/rss.xml"
          className="text-[var(--accent)] hover:underline"
        >
          RSS Feed
        </a>
      </div>
      <ChangelogView initialEntries={entries} />
    </main>
  )
}
