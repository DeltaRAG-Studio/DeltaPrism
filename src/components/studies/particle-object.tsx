'use client'

import React, { useEffect, useRef } from 'react'
import { useSite } from '@/components/theme-provider'

interface Point3D {
  x: number
  y: number
  z: number
  hue: number
  r: number
  layer: number
  group: number
  px: number
  py: number
  radius: number
  next: Point3D | null
}

export function ParticleObject({ mode }: { mode: number }) {
  const { resolvedTheme } = useSite()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(resolvedTheme)
  themeRef.current = resolvedTheme

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const { sin, cos, PI } = Math
    const points: Point3D[] = []
    const dot = (x: number, y: number, z: number, hue: number, r: number, layer = 0) => {
      points.push({ x, y, z, hue, r, layer, group: 0, px: 0, py: 0, radius: 0, next: null })
    }

    if (mode === 3) {
      for (let edge = 0; edge < 3; edge++) {
        const a = (edge * 2 * PI) / 3
        const b = a + (2 * PI) / 3
        for (let i = 0; i < 60; i++) {
          for (let j = 0; j <= 16; j++) {
            const u = i / 60
            const border = j === 0 || j === 16 || i === 0
            dot(
              sin(a) * (1 - u) + sin(b) * u,
              0.15 - cos(a) * (1 - u) - cos(b) * u,
              (j - 8) / 12,
              border ? 225 : 188 + edge * 32,
              border ? 2.1 : 1,
            )
          }
        }
      }
    } else if (mode === 9) {
      for (let i = 0; i < 230; i++) {
        const a = i / 22
        const x = (i - 115) / 62
        dot(x, 0.68 * sin(a), 0.68 * cos(a), 190, 2.1)
        dot(x, -0.68 * sin(a), -0.68 * cos(a), 255, 2.1)
        if (i % 7 === 0) {
          for (let j = -7; j < 8; j++) dot(x, j * 0.08 * sin(a), j * 0.08 * cos(a), 215, 1)
        }
      }
    } else {
      for (let j = -2; j <= 2; j++) {
        for (let i = -16; i <= 16; i++) {
          for (let l = -11; l <= 11; l++) {
            const edge = Math.abs(i) === 16 || Math.abs(l) === 11
            if (edge || (!(l % 3) && Math.abs(i) <= 13)) {
              dot(i * 0.064, l * 0.019, l * 0.073, 205, 1.15, j)
            }
          }
        }
      }
    }

    const planes = mode === 5 || mode === 10
    const highlight = mode === 10 ? 159 : 266
    const hues = [...new Set(points.map((p) => p.hue))]
    if (planes) hues.push(highlight)

    const bands = Array.from({ length: 32 }, (_, i) => ({
      alpha: Math.min(1, 0.68 + (i - 15.5) * 0.03),
      groups: hues.map((hue) => ({
        head: null as Point3D | null,
        light: `hsl(${hue},90%,41%)`,
        dark: `hsl(${hue},90%,74%)`,
      })),
    }))
    for (const p of points) p.group = hues.indexOf(p.hue)

    let frame: number | null = null
    let visible = false
    let resized = true
    let ratio = 1
    let w = 0
    let h = 0
    let x = 0
    let y = 0
    let gx = 0
    let gy = 0
    let strength = 0
    let over = false
    let prev: number | undefined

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
      }

      const elapsed = prev == null ? 16 : Math.min(64, now - prev)
      const blend = 1 - Math.exp(-elapsed / 68)
      x += (gx - x) * blend
      y += (gy - y) * blend
      strength += (Number(over) - strength) * blend
      prev = now

      ctx.clearRect(0, 0, w, h)
      const ms = reduced.matches ? 0 : now
      const dark = themeRef.current === 'dark'
      const t = ms * 0.00055
      const st = sin(t)
      const ct = cos(t)
      const yaw = 0.38 + 0.52 * st + x * (reduced.matches ? 0 : strength) * 0.65
      const pitch = -0.23 + 0.14 * ct + y * (reduced.matches ? 0 : strength) * 0.5
      const sy = sin(yaw)
      const cy = cos(yaw)
      const sp = sin(pitch)
      const cp = cos(pitch)
      const scale = Math.min(w / 4.6, h / 2.95)

      for (const p of points) {
        let u = p.x
        let v = p.y
        let z = p.z
        let r = p.r
        let group = p.group
        if (mode === 9) {
          v = p.y * ct + p.z * st
          z = p.z * ct - p.y * st
        } else if (planes) {
          const active = Math.max(0, 1 - Math.abs(p.layer - 2 * st))
          u += 0.3 * active
          v += p.layer * (0.34 + 0.055 * ct)
          r += 0.75 * active
          if (active > 0.5) group = 1
        }
        const a = u * cy + z * sy
        const b = z * cy - u * sy
        const depth = v * sp + b * cp
        const k = 5 / (5 - depth)
        p.px = w / 2 + a * k * scale
        p.py = h / 2 + (v * cp - b * sp) * scale * k
        p.radius = k * r
        const bucket = bands[Math.max(0, Math.min(31, Math.floor(16 + depth * 8)))].groups[group]
        p.next = bucket.head
        bucket.head = p
      }

      for (const band of bands) {
        for (const group of band.groups) {
          if (!group.head) continue
          ctx.globalAlpha = band.alpha
          ctx.fillStyle = dark ? group.dark : group.light
          ctx.beginPath()
          for (let p: Point3D | null = group.head; p; p = p.next) {
            ctx.moveTo(p.px + p.radius, p.py)
            ctx.arc(p.px, p.py, p.radius, 0, 2 * PI)
          }
          ctx.fill()
          group.head = null
        }
      }

      if (!reduced.matches) frame = requestAnimationFrame(draw)
    }

    const refresh = () => {
      if (frame != null) cancelAnimationFrame(frame)
      frame = null
      prev = undefined
      if (!visible || document.hidden) return
      if (reduced.matches) draw(0)
      else frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      gx = (e.clientX - rect.left) / rect.width - 0.5
      gy = (e.clientY - rect.top) / rect.height - 0.5
      over = true
    }
    const onLeave = () => {
      over = false
    }

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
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
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      reduced.removeEventListener('change', refresh)
    }
  }, [mode])

  return <canvas ref={canvasRef} aria-hidden="true" className="my-6 block h-[clamp(175px,27vw,290px)] w-full" />
}
