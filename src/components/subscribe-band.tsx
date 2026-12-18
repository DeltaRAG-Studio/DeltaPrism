'use client'

import React, { useState } from 'react'
import { Check, Mail, Rss } from 'lucide-react'
import { useOptions } from '@/components/site-options'
import { useSite } from './theme-provider'

export function SubscribeBand() {
  const { locale } = useSite()
  const { copy } = useOptions()
  const isZh = locale.startsWith('zh')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('submitting')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), locale }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      aria-label={isZh ? '订阅更新' : 'Subscribe'}
      className="rounded-[28px] border border-[var(--line)] p-6 sm:p-10"
      style={{ background: 'linear-gradient(135deg, var(--panel), var(--surface) 75%)' }}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-lg">
          <div className="dp-kicker inline-flex items-center gap-2 text-[var(--accent)]">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isZh ? '多渠道信息推送' : 'Release & Research Feed'}</span>
          </div>
          <h2 className="mt-2.5 text-2xl font-medium dp-title sm:text-3xl">
            {copy('subscribeTitle') || (isZh ? '第一时间获取新版本与实验报告' : 'Stay up to date with DeltaRAG Studio & DeltaPrism')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            {copy('subscribeIntro') || (isZh
              ? '支持邮件订阅，或直接使用 RSS / Atom / JSON Feed 接入任意阅读器与 Webhook。'
              : 'Subscribe by email, or plug our RSS, Atom, and JSON Feeds directly into your reader or webhooks.')}
          </p>
        </div>

        <div className="w-full max-w-md">
          {status === 'done' ? (
            <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] px-4 py-3.5 text-sm font-medium text-[var(--accent)]">
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {isZh ? '订阅成功！新动态发布时将通知你。' : 'Subscribed! You will receive future updates.'}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isZh ? '输入你的邮箱地址' : 'you@example.com'}
                aria-label="Email"
                className="min-h-[44px] flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="min-h-[44px] rounded-full bg-[var(--ink)] px-5 text-sm font-medium text-[var(--surface)] transition-opacity hover:opacity-80 disabled:opacity-50"
              >
                {status === 'submitting'
                  ? isZh
                    ? '提交中...'
                    : 'Saving...'
                  : copy('subscribeAction') || (isZh
                    ? '订阅更新'
                    : 'Subscribe')}
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="mt-2 text-xs text-red-500">
              {isZh ? '请输入有效的邮箱地址后重试。' : 'Please enter a valid email address and try again.'}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--dim)]">
            <a href="/rss.xml" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
              <Rss className="h-3 w-3" aria-hidden="true" />
              RSS 2.0
            </a>
            <a href="/atom.xml" className="hover:text-[var(--accent)]">
              Atom 1.0
            </a>
            <a href="/feed.json" className="hover:text-[var(--accent)]">
              JSON Feed
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
