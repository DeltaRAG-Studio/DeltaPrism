'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useSite } from '@/components/theme-provider'
import { Sticky3DStage } from './sticky-3d-stage'

const FAMILIES = [
  ['ICH Q9(R1)', 90, 339],
  ['NIST SP 800-63', 115, 115],
  ['NIST SP 800-53', 803, 803],
  ['RISC-V', 5761, 5762],
] as const

const BENCHMARK_RUNS = [
  { name: 'SciFact', k: 10, qBefore: 76.27, qAfter: 78.41, lBefore: 4416.4, lAfter: 5049.6 },
  { name: 'NFCorpus', k: 10, qBefore: 38.38, qAfter: 39.94, lBefore: 3323.6, lAfter: 3779.7 },
  { name: 'ViDoRe TAT-DQA', k: 5, qBefore: 55.51, qAfter: 72.55, lBefore: 242.3, lAfter: 23005 },
] as const

export function EvidenceSection() {
  const { locale, t } = useSite()
  const [mode, setMode] = useState<'quality' | 'latency'>('quality')

  const fmtPct = (v: number) =>
    (v / 100).toLocaleString(locale, { style: 'percent', minimumFractionDigits: 2 })
  const fmtInt = (v: number) => v.toLocaleString(locale)
  const fmtMs = (v: number) => `${v.toLocaleString(locale, { minimumFractionDigits: 1 })} ms`

  return (
    <section
      id="study"
      className="mx-auto w-[min(90%,760px)] border-b border-[var(--line)] py-16 sm:py-24"
    >
      <small className="text-sm text-[var(--dim)]">02 &nbsp; / &nbsp; {t.highlights}</small>
      <h2 className="mt-5 text-[clamp(34px,5vw,66px)] font-medium dp-display">
        {t.move}
      </h2>

      {/* Apple-style Sticky Scroll-Driven 3D Stage */}
      <Sticky3DStage />

      {/* Citation Drift by Family */}
      <div className="my-7 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <small className="text-sm text-[var(--dim)]">{t.moved}</small>
        <div className="mt-4 space-y-5 tabular-nums">
          {FAMILIES.map(([name, moved, total], idx) => {
            const pct = (100 * moved) / total
            return (
              <div key={name}>
                <div className="mb-2 flex items-baseline justify-between gap-3 text-[15px]">
                  <span>
                    {name} · {fmtInt(moved)} / {fmtInt(total)}
                  </span>
                  <b className="font-semibold">{fmtPct(pct)}</b>
                </div>
                <div className="h-[7px] w-full overflow-hidden rounded-full bg-[var(--panel)]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.2, 0.7, 0.25, 1] }}
                    className="h-full origin-left rounded-full bg-[var(--accent)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <p className="my-5 text-[15.5px] leading-relaxed text-[var(--dim)]">{t.mix}</p>
        <Link href="/experiments/exp9#results" className="font-medium text-[var(--accent)] hover:underline">
          Exp 09 · {t.exp9}
        </Link>
      </div>

      <p className="my-6 text-[16px] leading-relaxed text-[var(--dim)]">{t.limit}</p>

      {/* Region Retrieval */}
      <h3 className="mt-14 text-[clamp(24px,3.2vw,32px)] font-medium leading-tight dp-title">
        {t.regionTitle}
      </h3>
      <p className="my-5 text-lg leading-relaxed">{t.regionTest}</p>
      <div className="my-6 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <small className="text-sm text-[var(--dim)]">Docling 2.156.0 · Hit@4</small>
        <div className="mt-4 space-y-5 tabular-nums">
          {[
            { label: t.whole, value: 3.7, dim: true },
            { label: t.crops, value: 69.44, dim: false },
          ].map((row, idx) => (
            <div key={row.label}>
              <div className="mb-2 flex items-baseline justify-between gap-3 text-[15px]">
                <span>{row.label}</span>
                <b className="font-semibold">{fmtPct(row.value)}</b>
              </div>
              <div className="h-[7px] w-full overflow-hidden rounded-full bg-[var(--panel)]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.2, 0.7, 0.25, 1] }}
                  className="h-full origin-left rounded-full"
                  style={{
                    width: `${row.value}%`,
                    background: row.dim ? 'var(--dim)' : 'var(--accent)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="my-5 text-[15.5px] leading-relaxed text-[var(--dim)]">{t.regionResult}</p>
        <Link href="/experiments/exp3#results" className="font-medium text-[var(--accent)] hover:underline">
          Exp 03 · {t.exp3}
        </Link>
      </div>

      {/* Historical Snapshots */}
      <h3 className="mt-14 text-[clamp(24px,3.2vw,32px)] font-medium leading-tight dp-title">
        {t.historyTitle}
      </h3>
      <p className="my-5 text-lg leading-relaxed">{t.historyTest}</p>
      <div className="my-6 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <b className="block text-[clamp(28px,5vw,46px)] leading-tight font-semibold tracking-normal text-[var(--accent)] tabular-nums">
              143 / 143
            </b>
            <span className="mt-1 block text-sm text-[var(--dim)]">{t.found}</span>
          </div>
          <div>
            <b className="block text-[clamp(28px,5vw,46px)] leading-tight font-semibold tracking-normal text-[var(--accent)] tabular-nums">
              19 / 19
            </b>
            <span className="mt-1 block text-sm text-[var(--dim)]">{t.missing}</span>
          </div>
        </div>
        <p className="my-5 text-[15.5px] leading-relaxed text-[var(--dim)]">{t.review}</p>
        <Link href="/experiments/exp10#results" className="font-medium text-[var(--accent)] hover:underline">
          Exp 10 · {t.exp10}
        </Link>
      </div>

      {/* Reranking Quality vs Latency */}
      <h3 className="mt-14 text-[clamp(24px,3.2vw,32px)] font-medium leading-tight dp-title">
        {t.rank}
      </h3>
      <p className="my-5 text-lg leading-relaxed">
        {mode === 'latency' ? t.latencyGuide : t.compare}
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={mode === 'quality'}
          onClick={() => setMode('quality')}
          className={`min-h-[44px] rounded-full border border-[var(--line)] px-5 py-2 text-[15px] font-medium transition-colors ${
            mode === 'quality'
              ? 'bg-[var(--ink)] text-[var(--surface)]'
              : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--panel)]'
          }`}
        >
          {t.quality}
        </button>
        <button
          type="button"
          aria-pressed={mode === 'latency'}
          onClick={() => setMode('latency')}
          className={`min-h-[44px] rounded-full border border-[var(--line)] px-5 py-2 text-[15px] font-medium transition-colors ${
            mode === 'latency'
              ? 'bg-[var(--ink)] text-[var(--surface)]'
              : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--panel)]'
          }`}
        >
          {t.latency}
        </button>
      </div>

      <div className="mt-6 space-y-6 tabular-nums" aria-live="polite">
        {BENCHMARK_RUNS.map((run) => {
          const isLatency = mode === 'latency'
          const max = isLatency ? 25000 : 100
          const x = isLatency ? run.lBefore : run.qBefore
          const y = isLatency ? run.lAfter : run.qAfter
          const beforePct = (100 * x) / max
          const afterPct = (100 * y) / max
          const deltaColor = isLatency ? '#dc963c' : '#32b9ae'

          return (
            <div key={run.name}>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-[15px]">
                <span>
                  {run.name} {isLatency ? '· P50' : `· nDCG@${run.k}`}
                </span>
                <b className="inline-flex items-center gap-1.5 font-semibold">
                  <span>{isLatency ? fmtMs(x) : fmtPct(x)}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--dim)]" aria-hidden="true" />
                  <span>{isLatency ? fmtMs(y) : fmtPct(y)}</span>
                </b>
              </div>
              <div
                className="h-2 w-full rounded-full transition-all duration-500"
                style={{
                  background: `linear-gradient(to right, var(--accent) ${beforePct}%, ${deltaColor} ${beforePct}% ${afterPct}%, var(--panel) ${afterPct}%)`,
                }}
              />
            </div>
          )
        })}
      </div>

      <p className="mt-6 text-[16px] leading-relaxed text-[var(--dim)]">{t.tradeoff}</p>

      <div className="mt-9 flex flex-wrap items-center gap-6">
        <Link
          href="/experiments"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--ink)] px-6 py-3 text-[15px] font-medium text-[var(--surface)] transition-opacity hover:opacity-80"
        >
          {t.hub}
        </Link>
        <a
          href="https://github.com/Deltropy/DeltaRAG-Studio/blob/main/benchmarks/BENCHMARK_REPORT.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[15px] hover:underline"
        >
          <span>{t.report}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
