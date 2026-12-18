'use client'

import React, { useEffect, useRef } from 'react'
import { useSite } from '@/components/theme-provider'

export function PromoVideo() {
  const { locale, t } = useSite()
  const videoRef = useRef<HTMLVideoElement>(null)
  const src = locale === 'zh-CN' ? '/promo/DeltaRAG-75s.mp4' : '/promo/DeltaRAG-75s-en.mp4'
  const poster = locale === 'zh-CN' ? '/poster.jpg' : '/promo/poster-en.jpg'

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (el.getAttribute('src') === src) return
    const resume = !el.paused
    const time = el.currentTime
    el.poster = poster
    el.src = src
    if (time) el.currentTime = time
    if (resume) el.play().catch(() => {})
  }, [src, poster])

  return (
    <figure id="movie" className="mx-auto mt-14 w-[min(92%,1100px)] scroll-mt-[calc(var(--header-h)+20px)] sm:mt-20">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="none"
        poster={poster}
        src={src}
        className="block aspect-video w-full rounded-2xl bg-[#090a0d] sm:rounded-[20px]"
      />
      <figcaption className="my-4 text-center text-sm text-[var(--dim)]">
        {t.movie} · 01:15
      </figcaption>
    </figure>
  )
}
