'use client'

import React, { useEffect, useRef } from 'react'
import { useSite } from '@/components/theme-provider'

export function AmbientWave({
  zoneRef,
  className = 'h-[clamp(210px,42vh,440px)] w-full',
}: {
  zoneRef: React.RefObject<HTMLElement | null>
  className?: string
}) {
  const { resolvedTheme } = useSite()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(resolvedTheme)
  themeRef.current = resolvedTheme

  useEffect(() => {
    const canvas = canvasRef.current
    const zone = zoneRef.current ?? canvas
    if (!canvas || !zone) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame: number | null = null
    let previous: number | undefined
    let visible = false
    let resized = true
    let ratio = 1
    let x = 0
    let y = 0
    let strength = 0
    let goalX = 0
    let goalY = 0
    let over = false
    let clientX = 0
    let clientY = 0
    let dirty = false
    let gridWidth = 0
    let grid: Array<{
      u: number
      x: number
      pull: number
      s6: number
      c6: number
      s11: number
      c11: number
      s12: number
      c12: number
    }> = []
    let w = 0
    let h = 0

    const draw = (now: number) => {
      frame = null
      if (!visible || document.hidden) return
      const d = Math.min(window.devicePixelRatio || 1, 2)
      if (resized || ratio !== d) {
        w = canvas.clientWidth
        h = canvas.clientHeight
        if (!w || !h) return
        if (canvas.width !== Math.round(w * d)) canvas.width = Math.round(w * d)
        if (canvas.height !== Math.round(h * d)) canvas.height = Math.round(h * d)
        ctx.setTransform(d, 0, 0, d, 0, 0)
        ratio = d
        resized = false
        dirty = dirty || over
      }
      if (dirty) {
        const rect = canvas.getBoundingClientRect()
        const u = (clientX - rect.left) / rect.width - 0.5
        const v = (clientY - rect.top) / rect.height - 0.5
        over = Math.abs(u) <= 0.5 && Math.abs(v) <= 0.5
        if (over) {
          goalX = u
          goalY = v
        }
        dirty = false
      }

      const elapsed = previous == null ? 16 : Math.min(64, now - previous)
      const blend = 1 - Math.exp(-elapsed / 68)
      if (strength < 0.001 && over) x = goalX
      x += (goalX - x) * blend
      y += (goalY - y) * blend
      strength += (Number(over) - strength) * blend
      previous = now

      ctx.clearRect(0, 0, w, h)
      const ms = reduced.matches ? 0 : now
      const dark = themeRef.current === 'dark'
      const columns = Math.min(210, Math.ceil(w / 6))
      const rows = w < 1000 ? 104 : 68

      if (gridWidth !== w) {
        gridWidth = w
        grid = Array.from({ length: columns + 5 }, (_, n) => {
          const i = n - 2
          const u = i / columns
          return {
            u,
            x: u * w,
            pull: 0,
            s6: Math.sin(6 * u),
            c6: Math.cos(6 * u),
            s11: Math.sin(11 * u),
            c11: Math.cos(11 * u),
            s12: Math.sin(12 * i),
            c12: Math.cos(12 * i),
          }
        })
      }

      const activeStrength = reduced.matches ? 0 : strength
      for (const p of grid) {
        p.pull =
          activeStrength > 0.001
            ? activeStrength * (0.13 + y * 0.06) * Math.exp(-65 * (p.u - x - 0.5) ** 2)
            : 0
      }

      const phase = ms * 0.0004
      for (let j = 0; j < rows; j++) {
        const z = j / 67
        const depth = Math.min(z, 1)
        const a = 4 * depth + phase
        const b = 3 * depth + phase * 0.7
        const c = j * 4 + phase * 4
        const sa = 0.21 * Math.sin(a)
        const ca = 0.21 * Math.cos(a)
        const sb = 0.1 * Math.sin(b)
        const cb = 0.1 * Math.cos(b)
        const sc = 0.19 * Math.sin(c)
        const cc = 0.19 * Math.cos(c)
        const shift = Math.sin(phase + z * 6) * 4
        const lift = Math.sin(depth * 5)
        const radius = 0.65 + depth * 1.05
        const level = 0.34 + 0.67 * z
        const hue = j >= 43 && j <= 50 ? 195 - (j - 43) * 27 : 196 + 46 * depth
        ctx.fillStyle = `hsl(${hue},93%,${dark ? 72 : 47}%)`
        ctx.globalAlpha = 0.26 + depth * 0.7
        ctx.beginPath()
        for (const p of grid) {
          const py = h * (level + p.s6 * ca + p.c6 * sa + p.c11 * cb + p.s11 * sb - p.pull * lift)
          if (py < -3 || py > h + 3) continue
          const px = p.x + shift
          const r = radius * (1 + p.s12 * cc + p.c12 * sc)
          ctx.moveTo(px + r, py)
          ctx.arc(px, py, r, 0, Math.PI * 2)
        }
        ctx.fill()
      }

      if (!reduced.matches) frame = requestAnimationFrame(draw)
    }

    const refresh = () => {
      if (frame != null) cancelAnimationFrame(frame)
      frame = null
      previous = undefined
      if (!visible || document.hidden) return
      if (reduced.matches) draw(0)
      else frame = requestAnimationFrame(draw)
    }

    const onMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === 'touch') return
      clientX = event.clientX
      clientY = event.clientY
      dirty = true
    }
    const onLeave = () => {
      dirty = false
      over = false
    }

    zone.addEventListener('pointermove', onMove)
    zone.addEventListener('pointerleave', onLeave)
    zone.addEventListener('pointercancel', onLeave)
    const ro = new ResizeObserver(() => {
      resized = true
      refresh()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) onLeave()
      refresh()
    })
    io.observe(canvas)
    const mo = new MutationObserver(refresh)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    document.addEventListener('visibilitychange', refresh)
    reduced.addEventListener('change', refresh)

    return () => {
      if (frame != null) cancelAnimationFrame(frame)
      zone.removeEventListener('pointermove', onMove)
      zone.removeEventListener('pointerleave', onLeave)
      zone.removeEventListener('pointercancel', onLeave)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      reduced.removeEventListener('change', refresh)
    }
  }, [zoneRef])

  return (
    <div className={`pointer-events-none ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  )
}
