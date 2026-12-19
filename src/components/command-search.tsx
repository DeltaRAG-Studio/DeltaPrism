'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, Box, FileText, FlaskConical, History, Newspaper, Search, Users, X } from 'lucide-react'
import { useSite } from './theme-provider'
import type { SearchHit } from '@/lib/search'

const icons = {
  study: FlaskConical, news: Newspaper, changelog: History, page: FileText,
  member: Users, announcement: Bell, product: Box,
}

export function CommandSearch({ demo = true }: { demo?: boolean }) {
  const { locale } = useSite()
  const isZh = locale.startsWith('zh')
  const router = useRouter()

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<SearchHit[]>([])
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}&lang=${encodeURIComponent(locale)}`, {
        signal: controller.signal,
      })
        .then((r) => r.json())
        .then((d: { hits?: SearchHit[] }) => {
          setHits(d.hits || [])
          setSelected(0)
        })
        .catch(() => {})
    }, 100)
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [open, query, locale])

  const go = (href: string) => {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected((s) => Math.min(hits.length - 1, s + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected((s) => Math.max(0, s - 1))
    } else if (e.key === 'Enter' && hits[selected]) {
      e.preventDefault()
      go(hits[selected].href)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={isZh ? '全站搜索' : 'Search'}
        title={isZh ? '搜索 (⌘K)' : 'Search (⌘K)'}
        className="grid size-10 place-items-center rounded-full"
      >
        <Search size={19} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? '全站搜索' : 'Search DeltaPrism'}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--dim)]" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={
                  demo
                    ? (isZh ? '搜索实验、文章、产品、更新日志...' : 'Search studies, news, products, changelog...')
                    : (isZh ? '搜索文章、页面、成员、通知...' : 'Search news, pages, members, announcements...')
                }
                className="flex-1 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--dim)]"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-7 w-7 place-items-center rounded-lg text-[var(--dim)] hover:bg-[var(--panel)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {hits.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--dim)]">
                  {isZh ? '没有找到匹配内容' : 'No matching results'}
                </p>
              ) : (
                hits.map((hit, idx) => (
                  <button
                    key={`${hit.type}-${hit.href}`}
                    type="button"
                    onClick={() => go(hit.href)}
                    onMouseEnter={() => setSelected(idx)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      idx === selected ? 'bg-[var(--panel)]' : 'hover:bg-[var(--panel)]/60'
                    }`}
                  >
                    <span className="mt-0.5 text-[var(--accent)]">
                      {React.createElement(icons[hit.type], { className: 'h-4 w-4', 'aria-hidden': true })}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-[var(--ink)]">
                        {hit.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--dim)]">
                        {hit.subtitle}
                      </span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
