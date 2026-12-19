'use client'

import { useAnnouncements } from './use-announcements'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Megaphone } from 'lucide-react'
import { useSite } from '../theme-provider'
import { useOptions } from '../site-options'
import { isAdminLink } from '@/lib/admin-links'
import { announcementHref, announcementTitle, type PublicAnnouncement } from '@/lib/announcements'

export function AnnouncementBanner({ notices: initial, ocean = false }: { notices: PublicAnnouncement[]; ocean?: boolean }) {
  const { locale } = useSite()
  const { s } = useOptions()
  const notices = useAnnouncements(initial)
  const [open, setOpen] = useState(false)
  const [clipped, setClipped] = useState(false)
  const container = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const headline = useRef<HTMLSpanElement>(null)
  const zh = locale.startsWith('zh')
  const first = notices[0]
  const title = first && announcementTitle(first.titles, locale)

  useEffect(() => {
    const node = headline.current
    if (!node) return
    const observer = new ResizeObserver(() => setClipped(node.scrollWidth > node.clientWidth))
    observer.observe(node)
    return () => observer.disconnect()
  }, [title, notices.length])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  const multiple = notices.length > 1
  const expandable = multiple || clipped
  useEffect(() => {
    if (!first || !expandable) setOpen(false)
  }, [first, expandable])
  if (!first) return null
  const surface = ocean ? 'border-white/20 bg-slate-950/45 text-white backdrop-blur-md' :
    'border-[var(--line)] bg-[var(--panel)]'
  function item(notice: PublicAnnouncement, compact = false) {
    const href = announcementHref(notice.href)
    const text = <span ref={compact ? headline : undefined} className={compact ? 'truncate' : '[overflow-wrap:anywhere]'}>
      {announcementTitle(notice.titles, locale)}
    </span>
    return href && (!s.hideAdminEntry || !isAdminLink(href)) ?
      <Link href={href} className="flex min-w-0 items-center gap-1 hover:underline underline-offset-2">
        {text}<ArrowUpRight className="size-3 shrink-0" aria-hidden="true"/>
      </Link> : text
  }

  return <section ref={container} aria-label={zh ? '通知' : 'Announcements'}
    className={'home-notice absolute inset-x-0 mx-auto w-fit max-w-[min(92%,32rem)] text-left text-xs ' +
      (ocean ? 'z-20 top-[calc(var(--header-h)+4px)]' : 'top-1 z-[1]')}>
    <div className={'flex h-7 items-center gap-2 rounded-full border px-3 ' + surface}>
      <Megaphone className="size-3.5 shrink-0" aria-hidden="true"/>
      <div aria-live="polite" className="flex min-w-0">{item(first, true)}</div>
      {expandable && <button ref={toggle} type="button" aria-expanded={open}
        aria-label={zh ? '查看完整通知' : 'View announcements'}
        className="-mr-2 flex h-7 shrink-0 items-center gap-1 px-2 tabular-nums"
        onClick={() => setOpen(!open)}>
        {multiple && notices.length}
        <ChevronDown className={'size-3.5 transition-transform motion-reduce:transition-none ' + (open ? 'rotate-180' : '')}/>
      </button>}
    </div>
    {expandable && open && <ul data-lenis-prevent className={
      'absolute left-1/2 mt-2 max-h-[45dvh] w-[min(90vw,28rem)] -translate-x-1/2 space-y-3 overflow-auto rounded-xl border p-4 text-sm shadow-lg ' +
      (ocean ? 'bg-slate-950/95 border-white/20 text-white' : surface)}>
      {notices.map(notice => <li key={notice.id}>{item(notice)}</li>)}
    </ul>}
  </section>
}
