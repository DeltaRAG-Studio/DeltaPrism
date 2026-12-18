interface Point3D {
  x: number
  y: number
  z: number
  hue: number
  r: number
  group: number
  px: number
  py: number
  radius: number
  next: Point3D | null
}

export function createHelix(ctx: CanvasRenderingContext2D) {
  const { sin, cos, PI } = Math

  // Extend both strands beyond the viewport during the wide opening shot.
  const points: Point3D[] = []
  const dot = (x: number, y: number, z: number, hue: number, r: number) => {
    points.push({ x, y, z, hue, r, group: 0, px: 0, py: 0, radius: 0, next: null })
  }
  for (let i = -112; i <= 342; i++) {
    const a = i / 22
    const x = (i - 115) / 62
    dot(x, 0.68 * sin(a), 0.68 * cos(a), 190, 2.1)
    dot(x, -0.68 * sin(a), -0.68 * cos(a), 255, 2.1)
    if (i % 7 === 0) {
      for (let j = -7; j < 8; j++) {
        dot(x, j * 0.08 * sin(a), j * 0.08 * cos(a), 215, 1)
      }
    }
  }

  const hues = [...new Set(points.map((p) => p.hue))]
  const bands = Array.from({ length: 32 }, (_, i) => ({
    alpha: Math.min(1, 0.6 + (i - 15.5) * 0.035),
    groups: hues.map((hue) => ({
      head: null as Point3D | null,
      light: `hsl(${hue},90%,41%)`,
      dark: `hsl(${hue},90%,74%)`,
    })),
  }))
  for (const p of points) p.group = hues.indexOf(p.hue)

  return (w: number, h: number, p: number, dark: boolean) => {
    const arc = sin(p * PI)
    const yaw = -0.22 + p * 1.12 * PI
    const pitch = -0.14 + 0.42 * arc
    const zoom = 1 + 0.64 * arc - 0.18 * p
    const scale = Math.max(w / 5.3, h / 4.8) * zoom
    const rScale = Math.min(1.7, Math.max(.85, w / 1200)) * zoom
    const centerY = h * (.44 - .13 * p)
    const twist = p * 2.45 * PI
    const stw = sin(twist)
    const ctw = cos(twist)
    const spread = 1 + 0.22 * arc

    const sy = sin(yaw)
    const cy = cos(yaw)
    const sp = sin(pitch)
    const cp = cos(pitch)

    ctx.clearRect(0, 0, w, h)

    for (const pt of points) {
      const u = pt.x
      const v = (pt.y * ctw + pt.z * stw) * spread
      const z = (pt.z * ctw - pt.y * stw) * spread
      const a = u * cy + z * sy
      const b = z * cy - u * sy
      const depth = v * sp + b * cp
      const k = 5.4 / (5.4 - depth)
      pt.px = w / 2 + a * k * scale
      pt.py = centerY + (v * cp - b * sp) * scale * k
      pt.radius = Math.min(4, k) * pt.r * rScale
      if (pt.px < -20 || pt.px > w + 20 || pt.py < -20 || pt.py > h + 20) continue
      const bucket = bands[Math.max(0, Math.min(31, Math.floor(16 + depth * 8)))].groups[pt.group]
      pt.next = bucket.head
      bucket.head = pt
    }

    for (const band of bands) {
      for (const group of band.groups) {
        if (!group.head) continue
        ctx.globalAlpha = band.alpha
        ctx.fillStyle = dark ? group.dark : group.light
        ctx.beginPath()
        for (let pt: Point3D | null = group.head; pt; pt = pt.next) {
          ctx.moveTo(pt.px + pt.radius, pt.py)
          ctx.arc(pt.px, pt.py, pt.radius, 0, 2 * PI)
        }
        ctx.fill()
        group.head = null
      }
    }
  }
}
