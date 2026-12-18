'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useSite } from '@/components/theme-provider'
import { ArtCanvas } from '../art-canvas'
import { Briefing } from '../news/briefing'
import { type EditorialPost } from '@/lib/content/posts'

export function BentoSpotlight({ posts }: { posts: EditorialPost[] }) {
  const { locale } = useSite()
  const isZh = locale.startsWith('zh')

  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
      {/* 1. OpenAI-style Asymmetric Bento Feature Grid */}
      <section className="py-12 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* 7-col Hero Card: DeltaRAG Studio */}
          <Link
            href="/product/deltarag"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)] lg:col-span-7"
          >
            <ArtCanvas
              variant="studio-horizon"
              className="aspect-[16/10] w-full lg:aspect-auto lg:min-h-[380px] lg:flex-1"
            />
            <div className="p-6 sm:p-8">
              <div className="dp-kicker flex items-center gap-2 text-[var(--accent)]">
                <span>{isZh ? '产品' : 'Product'}</span>
                <span className="text-[var(--dim)]">·</span>
                <span className="text-[var(--dim)]">DeltaRAG Studio</span>
              </div>
              <h2 className="mt-2.5 text-2xl font-medium leading-tight dp-title transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                {isZh
                  ? 'DeltaRAG Studio：面向持续修订文档的可视化检索与引文审计台'
                  : 'DeltaRAG Studio: Visual workspace for version-aware retrieval & citations'}
              </h2>
              <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
                {isZh
                  ? '分别追踪文本、精确页码区域与生效日期。支持在线体验或 Docker 单容器自托管。'
                  : 'Track text, exact page regions, and effective dates separately. Launch online or self-host via Docker.'}
              </p>
            </div>
          </Link>

          {/* Right 5-col Stacked Product & Research Cards */}
          <div className="grid gap-5 lg:col-span-5">
            <Link
              href="/products/cli"
              className="group flex flex-col overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)] sm:flex-row lg:flex-col"
            >
              <ArtCanvas
                variant="cli-obsidian"
                className="aspect-[16/9] w-full sm:w-56 sm:shrink-0 lg:aspect-[16/8.5] lg:w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="dp-kicker text-[var(--accent)]">
                    DeltaRAG-CLI
                  </div>
                  <h3 className="mt-1.5 text-xl font-medium leading-snug dp-title group-hover:text-[var(--accent)]">
                    {isZh
                      ? '一行 pip 安装，在终端与 CI 中运行增量检索'
                      : 'Install with pip and run version-aware retrieval in your terminal'}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)]">
                  {isZh ? '查看 CLI 指南' : 'Explore CLI'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            <div className="grid gap-5 sm:grid-cols-2">
              <Link
                href="/experiments/exp9"
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
              >
                <ArtCanvas variant="drift-coral" compact className="aspect-[16/10] w-full" />
                <div className="p-4">
                  <div className="dp-kicker text-[var(--dim)]">Exp 09 · Research</div>
                  <h3 className="mt-1 text-base font-medium leading-snug group-hover:text-[var(--accent)]">
                    {isZh ? '96.44% 跨版本引用漂移' : '96.44% citation drift'}
                  </h3>
                </div>
              </Link>

              <Link
                href="/experiments/exp10"
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--accent)]"
              >
                <ArtCanvas variant="temporal-jade" compact className="aspect-[16/10] w-full" />
                <div className="p-4">
                  <div className="dp-kicker text-[var(--dim)]">Exp 10 · Science</div>
                  <h3 className="mt-1 text-base font-medium leading-snug group-hover:text-[var(--accent)]">
                    {isZh ? '143/143 零泄漏历史回溯' : '143/143 zero-leak snapshots'}
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Briefing posts={posts} />
    </div>
  )
}
