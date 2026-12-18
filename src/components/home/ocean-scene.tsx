'use client'

import { useSite } from '../theme-provider'
import { useOptions } from '@/components/site-options'
import { createWildlife } from './ocean-life'
import { createDoorRays, refraction } from './refraction'
import { useEffect, useRef } from 'react'

export function OceanScene() {
  const { s } = useOptions()
  const { resolvedTheme } = useSite()
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const doorRays=createDoorRays()
    const track = canvas.closest('.door-track')
    const hero = canvas.closest<HTMLElement>('.ocean-hero')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let wildlife: ReturnType<typeof createWildlife> | undefined
    const dust = Array.from({ length: 270 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), phase: Math.random() * 6.28,
    }))
    let w = 0, h = 0, time = 0, last = 0, frame = 0
    let visible = false
    let aim = 0, current = 0

    function draw(c: CanvasRenderingContext2D) {
      c.clearRect(0, 0, w, h)
      c.globalCompositeOperation = 'lighter'
      // Match the photograph's object-fit crop and the light escaping the door.
      const scale = Math.max(w / 1672, h / 941)
      const open = !s.heroImage && track ? Number(hero?.style.getPropertyValue('--swing')) || 0 : 0
      const doorX = w / 2 + (30 - 38*open) * scale
      const doorY = (h - 941 * scale) * .8 + 674 * scale
      const sunX = Math.max(-w * .25, w / 2 - 640 * scale)
      const t = time
      function glow(x: number, y: number, radius: number, color: string) {
        const g = c.createRadialGradient(x, y, 0, x, y, radius)
        g.addColorStop(0, color)
        g.addColorStop(1, 'transparent')
        c.fillStyle = g
        c.fillRect(x - radius, y - radius, radius * 2, radius * 2)
      }

      // Each beam changes direction and intensity independently with the surface swell.
      if (s.lightEffects !== false) for (let i = 0; i < 21; i++) {
        const phase = i * 4.3
        const base = sunX + Math.sin(phase) * h * .12
        const slope = .2 + i * .052 + .065 * Math.sin(t * .58 + phase) + current * .07
        const width = h * (.012 + .042 * (1 + Math.cos(phase)))
        c.save()
        c.transform(1, 0, slope, 1, base, 0)
        const light = c.createLinearGradient(-width, 0, width, 0)
        light.addColorStop(0, 'transparent')
        light.addColorStop(.5, 'rgb(125 223 255)')
        light.addColorStop(1, 'transparent')
        c.fillStyle = light
        c.globalAlpha = .038 + .03 * Math.sin(t * .97 + phase)
        c.fillRect(-width, 0, width * 2, h)
        c.restore()
      }
      c.globalAlpha = s.lightEffects === false ? 0 : .38 + .18 * Math.sin(t * 1.4)
      glow(doorX, doorY, 145 * scale, '#ffb55e')
      glow(doorX, doorY + 105 * scale, 75 * scale, '#ffe2b6')

      if (!reduced.matches) {
        if (s.lightEffects !== false) {
          if (open < .12) refraction(c, sunX, w, h, t, current, 1-open/.12)
          if (open > 0) doorRays(c,doorX,doorY,scale,t,open)
        }
        if (s.wildlife !== false) {
          wildlife ??= createWildlife(resolvedTheme === 'dark')
          wildlife(c, w, h, t)
        }
      }
      c.fillStyle = '#baf6ff'
      for (const p of dust) {
        const speed = .009 + p.z * .021
        const x = p.x * w + Math.sin(p.phase + t * .46) * 18 + current * p.z * 24
        const y = ((p.y + t * speed) % 1) * h
        c.globalAlpha = (.19 + .15 * Math.cos(t * 1.7 + p.phase)) * Math.sin(Math.PI * y / h)
        c.beginPath()
        c.arc(x, y, .35 + 1.55 * p.z ** 4, 0, Math.PI * 2)
        c.fill()
      }
      c.globalAlpha = 1
    }

    const tick = (now: number) => {
      if (now - last >= 32) {
        time += Math.min(60, now - last) / 1000
        last = now
        current += (aim - current) * .06
        draw(ctx)
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden || track?.hasAttribute('data-finished')) return
      draw(ctx)
      if (!reduced.matches) frame = requestAnimationFrame(tick)
    }
    const activity = new MutationObserver(sync)
    if (track) activity.observe(track, { attributeFilter: ['data-finished'] })
    const resize = new ResizeObserver(() => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      const ratio = Math.min(1.5, devicePixelRatio)
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      sync()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const move = (event: PointerEvent) => { aim = event.clientX / innerWidth - .5 }
    resize.observe(canvas)
    observer.observe(canvas)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      activity.disconnect()
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', move)
    }
  }, [s.heroImage, s.wildlife, s.lightEffects, resolvedTheme])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="ocean-camera absolute inset-0 bg-[#003561]">
        {s.heroImage ? <img src={s.heroImage} alt="" fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_80%]" /> :
          <div className="ocean-photo">
            <img src="/ocean-clear.webp" alt="" fetchPriority="high" />
            <div className="door-light" />
            <div className="door-opening"><div className="door-leaf" /></div>
          </div>}
        <canvas ref={ref} className="absolute inset-0 h-full w-full [mask-image:linear-gradient(black_60%,transparent_96%)]" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#001633b5,#00193933_13%,transparent_51%,transparent_84%,#00142a66)]" />
      <div className="door-bloom" />
    </div>
  )
}
