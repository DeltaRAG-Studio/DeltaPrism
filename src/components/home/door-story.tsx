'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import './door-story.css'

function ramp(p: number, from: number, to: number) {
  const x = Math.max(0, Math.min(1, (p - from) / (to - from)))
  return x*x*(3-2*x)
}

export function DoorStory({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const track = root.current
    if (!track || !enabled) return
    const hero = track.querySelector<HTMLElement>('.ocean-hero')!
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = -1
    let padding = 0
    const measure = () => {
      padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    }
    measure()
    const paint = () => {
      frame = 0
      const box = track.getBoundingClientRect()
      const distance = box.height - hero.offsetHeight - padding
      const p = media.matches || distance <= 0 ? 0 : Math.min(1, Math.max(0, -box.top / distance))
      if (previous === p) return
      previous = p
      const move = ramp(p,0,.9)
      const open = ramp(p,.06,.69)
      const light = ramp(p,.56,.89)
      const set = (key: string, value: number) => hero.style.setProperty('--'+key, value.toFixed(5))
      set('approach',move)
      set('pass',ramp(p,.53,.9))
      set('swing',open)
      set('illuminate',light)
      set('intro',1-ramp(p,0,.28))
      set('reveal',1-ramp(p,.71,.975))
      if (hero.inert !== (p > .28)) hero.inert = p > .28
      if (track.hasAttribute('data-finished') !== (p >= .975)) {
        track.toggleAttribute('data-finished', p >= .975)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const resize = new ResizeObserver(() => { measure(); schedule() })
    resize.observe(track)
    resize.observe(hero)
    window.addEventListener('scroll',schedule,{ passive:true })
    media.addEventListener('change',schedule)
    paint()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll',schedule)
      media.removeEventListener('change',schedule)
      cancelAnimationFrame(frame)
      hero.inert = false
      track.removeAttribute('data-finished')
    }
  }, [enabled])

  return <div ref={root} className={enabled ? 'door-track' : undefined}>{children}</div>
}
