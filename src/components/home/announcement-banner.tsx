'use client'

import Link from 'next/link'
import { ArrowUpRight, Megaphone } from 'lucide-react'
import { useSite } from '../theme-provider'
import { useOptions } from '../site-options'
import { isAdminLink } from '@/lib/admin-links'
import { announcementHref, announcementTitle, type PublicAnnouncement } from '@/lib/announcements'

export function AnnouncementBanner({ notices, ocean = false }: { notices: PublicAnnouncement[]; ocean?: boolean }) {
  const { locale } = useSite()
  const { s } = useOptions()
  if (!notices.length) return null
  const label = locale.startsWith('zh') ? '通知' : 'Announcements'
  return <section aria-label={label} className={
    'relative z-10 mx-auto w-full max-w-3xl rounded-xl border px-4 py-3 text-left text-sm ' +
    (ocean ? 'mb-5 w-[min(90%,768px)] border-white/30 bg-slate-950/45 text-white backdrop-blur-md' :
      'mt-4 border-[var(--line)] bg-[var(--panel)]')
  }>
    <div className="flex items-start gap-3">
      <Megaphone className="mt-0.5 size-4 shrink-0" aria-hidden="true"/>
      <div className="min-w-0 flex-1">
        <h2 className="mb-1 font-medium">{label}</h2>
        <ul className="max-h-24 space-y-2 overflow-auto" data-lenis-prevent>
          {notices.map(notice => {
            const title = announcementTitle(notice.titles, locale)
            const href = announcementHref(notice.href)
            return <li key={notice.id} className="[overflow-wrap:anywhere]">
              {href && (!s.hideAdminEntry || !isAdminLink(href)) ?
                <Link href={href} className="inline-flex items-center gap-1 hover:underline">{title}<ArrowUpRight className="size-3 shrink-0" aria-hidden="true"/></Link> :
                title}
            </li>
          })}
        </ul>
      </div>
    </div>
  </section>
}
