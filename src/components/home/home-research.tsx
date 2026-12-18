import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ArtCanvas, type ArtVariant } from '@/components/art-canvas'

export function HomeResearch({ isZh }: { isZh: boolean }) {
  const researchCards: Array<{
    href: string
    code: string
    tag: string
    variant: ArtVariant
    title: string
    summary: string
  }> = [
    {
      href: '/experiments/exp9',
      code: 'Exp 09',
      tag: isZh ? '研究' : 'Research',
      variant: 'drift-coral',
      title: isZh ? '96.44% 跨版本引用位置漂移' : '96.44% citation drift across real revisions',
      summary: isZh
        ? '2,551 页真实修订语料中，6,769 / 7,019 个复用片段改变了页码或章节。'
        : '6,769 of 7,019 reused passages changed page or section across 2,551 revised pages.',
    },
    {
      href: '/experiments/exp10',
      code: 'Exp 10',
      tag: isZh ? '科学' : 'Science',
      variant: 'temporal-jade',
      title: isZh ? '143/143 零泄漏历史快照检索' : '143/143 point-in-time retrieval with zero leaks',
      summary: isZh
        ? '按历史日期精准回溯当时版本，未来泄漏 0/79、过期泄漏 0/60。'
        : 'Exact historical snapshots with 0/79 future leaks and 0/60 expired leaks.',
    },
    {
      href: '/experiments/exp3',
      code: 'Exp 03',
      tag: isZh ? '研究' : 'Research',
      variant: 'region-cobalt',
      title: isZh ? 'Docling 区域裁切提升 +65.74 个百分点' : '+65.74 pp exact region retrieval with Docling',
      summary: isZh
        ? '9 份 PDF、216 道多模态问题上，精确区域 Hit@4 从 3.70% 跃升至 69.44%。'
        : 'Region Hit@4 rose from 3.70% to 69.44% across 216 multimodal PDF questions.',
    },
  ]

  return (
      <section className="mx-auto max-w-[1360px] border-t border-[var(--line)] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-9 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-medium dp-title sm:text-4xl">
            {isZh ? '精选开源研究' : 'Featured research'}
          </h2>
          <Link
            href="/experiments"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            <span>{isZh ? '全部 11 组实验' : 'All 11 studies'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {researchCards.map((item) => (
            <Link key={item.code} href={item.href} className="group flex flex-col">
              <ArtCanvas
                variant={item.variant}
                compact
                className="aspect-[16/10] w-full rounded-[22px] border border-[var(--line)]"
              />
              <div className="mt-4 text-xs font-medium text-[var(--dim)]">
                {item.tag} · {item.code}
              </div>
              <h3 className="mt-1.5 text-xl font-medium leading-snug dp-title group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>
  )
}
