'use client'

import { useEffect, useRef } from 'react'


type Brush = CanvasRenderingContext2D
const { sin, cos, PI } = Math

function terminal(c: Brush, w: number, h: number, t: number, pointer: number) {
  const phase = t*.32
  const gap = Math.max(6, w/170)
  for (let j=0;j<57;j++) {
    const z = ((j + phase*4)%57)/57
    const base = h*(.63 + z*z*.53)
    const power = sin(z*PI)**.6
    c.fillStyle = j%9 === 0 ? '#d2fff9' : j%3 === 0 ? '#6cbaff' : '#4cf2cf'
    c.globalAlpha = power*(.34+.5*z)
    const pitch = gap*(.63+z)
    for (let i=-3;i<w/pitch+4;i++) {
      const x = (i + sin(z*6+phase)*1.3)*pitch
      const u = x/w + pointer*.065
      const y = base + h*(.09*sin(8*u-6*z+phase)+.04*sin(17*u+z*9+phase)+.06*cos(4*u+z*8))*(.36+z)
      c.fillRect(x,y,1+z*2,j%9 ? 1+z : 2+z*5)
    }
  }
  c.globalAlpha=1
}

export function TerminalArt() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current!
    const ctx=canvas.getContext('2d')
    if(!ctx) return
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const draw=terminal
    let frame=0, last=0, t=0, target=0, cursor=0, visible=false
    const tick=(now:number)=>{
      if(now-last>=32 || !frame){
        t+=Math.min(.06,(now-last)/1000)
        last=now
        cursor+=(target-cursor)*.06
        ctx.save()
        ctx.clearRect(0,0,canvas.width,canvas.height)
        draw(ctx,canvas.clientWidth,canvas.clientHeight,media.matches ? 0 : t,media.matches ? 0 : cursor)
        ctx.restore()
      }
      if(!media.matches) frame=requestAnimationFrame(tick)
    }
    const sync=()=>{
      cancelAnimationFrame(frame)
      frame=0
      if(visible && !document.hidden) tick(performance.now())
    }
    const resize=new ResizeObserver(()=>{
      const d=Math.min(1.6,devicePixelRatio)
      canvas.width=canvas.clientWidth*d
      canvas.height=canvas.clientHeight*d
      ctx.setTransform(d,0,0,d,0,0)
      sync()
    })
    const observer=new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; sync() })
    const move=(e:PointerEvent)=>{target=e.clientX/innerWidth-.5}
    resize.observe(canvas)
    observer.observe(canvas)
    window.addEventListener('pointermove',move)
    document.addEventListener('visibilitychange',sync)
    media.addEventListener('change',sync)
    return ()=>{
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove',move)
      media.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[])
  return <canvas className="product-art" ref={ref} aria-hidden="true"/>
}
