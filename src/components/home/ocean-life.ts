import { whale, shrimp, jelly } from './ocean-species'
type Context = CanvasRenderingContext2D
const { sin, cos, PI, random } = Math

function fish(c: Context, phase: number) {
  const tail = sin(phase) * 2.4
  c.fillStyle = '#002945'
  c.beginPath()
  c.moveTo(12, 0)
  c.quadraticCurveTo(4, -6, -7, 0)
  c.lineTo(-12, tail - 3)
  c.lineTo(-11, tail)
  c.lineTo(-12, tail + 3)
  c.lineTo(-7, 1)
  c.quadraticCurveTo(5, 6, 12, 0)
  c.fill()
  c.fillStyle = '#99e1f3'
  c.beginPath()
  c.moveTo(-5, 0)
  c.quadraticCurveTo(4, -4.7, 10, -.5)
  c.quadraticCurveTo(5, -2, -5, 0)
  c.fill()
}

function manta(c: Context, t: number) {
  const flap = sin(t * 2)
  c.strokeStyle = '#00213e'
  c.lineWidth = 1.3
  c.beginPath()
  c.moveTo(-10, 0)
  c.quadraticCurveTo(-40, 4, -68, sin(t * 1.7) * 5)
  c.stroke()
  for (const side of [-1, 1]) {
    const tip = side * 17 - 21 * flap
    const bend = side * 10 - 13 * sin(t * 2 + .75)
    c.fillStyle = side < 0 ? '#103f59' : '#00243f'
    c.beginPath()
    c.moveTo(18, 0)
    c.bezierCurveTo(9, bend, -7, tip, -27, tip)
    c.bezierCurveTo(-11, bend, -21, side * 3, -9, 0)
    c.fill()
  }
  c.fillStyle = '#00243f'
  c.beginPath()
  c.ellipse(2, 0, 18, 5, 0, 0, 2 * PI)
  c.fill()
  for (const y of [-3, 3]) {
    c.beginPath()
    c.moveTo(13, y)
    c.lineTo(24, y * 1.55)
    c.lineTo(17, 0)
    c.fill()
  }
}

export const daylight = ['fish', 'whale', 'shrimp'] as const
export const night = [...daylight, 'jelly', 'manta'] as const
type Species = typeof night[number]

// Keep the full atlas available while only these species are active.
export function activeSpecies(dark:boolean):Species[] {
  return (dark ? night : daylight).filter(s=>s==='fish' || s==='manta')
}

export function createWildlife(dark: boolean) {
  const pool = activeSpecies(dark)
  const atlas = new Image()
  atlas.src = '/marine.webp'
  const span = (low: number, high: number) => low + random()*(high-low)
  function encounter(start: number, previous?: Species) {
    const choices = pool.length===1 ? pool : pool.filter(kind => kind !== previous)
    const kind = choices[Math.floor(random()*choices.length)]
    const count = kind === 'fish' ? span(10,26) : kind === 'shrimp' ? span(2,7) : kind === 'jelly' ? span(1,4) : 1
    return {
      start, kind, direction: random() > .5 ? 1 : -1,
      duration: kind === 'whale' ? span(29,40) : kind === 'jelly' ? span(16,23) : span(10,18),
      level: span(.43,.58), rise: span(-.09,.06), depth: span(.65,1.08),
      phase: span(0,PI*2), variant: Math.floor(random()*3),
      school: Array.from({ length: Math.floor(count) }, (_,i) => ({
        x: i ? span(-.9,.65) : 0, y: i ? span(-.6,.6) : 0,
        size: i ? span(.55,1.16) : 1, phase: span(0,PI*2), rate: span(.85,1.18),
      })),
    }
  }
  let scene = encounter(-3)
  return (c: Context, w: number, h: number, t: number) => {
    const u = (t - scene.start) / scene.duration
    if (u > 1) {
      scene = encounter(t + span(1,6), scene.kind)
      return
    }
    if (u < 0) return
    const { kind, direction, phase, depth } = scene
    const size = Math.min(1.7, Math.max(.74, w / 960)) * depth
    const whaleScale = Math.min(2.15, w * .72 / (252 * size))
    const offset = kind === 'whale' ? 135 * size * whaleScale : Math.min(w * .3, 170 * size)
    const drift = u + .012 * sin(u*PI*4 + phase)
    const x = (w + 2 * offset) * drift - offset
    const y = h*(scene.level + scene.rise*(u-.5) + .032*sin(u*PI*2+phase))
    const ready = atlas.complete && atlas.naturalWidth > 0
    c.save()
    c.globalCompositeOperation = 'source-over'
    c.globalAlpha = Math.min(1,u*7,(1-u)*7) * (.44 + .34*depth)
    c.translate(direction > 0 ? x : w-x, y)
    c.scale(direction * size,size)
    c.rotate(.10*cos(u*PI*2+phase) + scene.rise*.4)
    if (kind === 'manta') {
      c.scale(1.6,1.6)
      manta(c,t)
    } else if (kind === 'whale') {
      c.scale(whaleScale, whaleScale)
      const stroke = t * 1.06 + phase
      c.translate(0, 4 * sin(stroke - 1.3))
      c.rotate(.042 * sin(stroke))
      if (!ready) whale(c,t)
      else {
        // The narrow tail stock flexes independently of the torso.
        c.drawImage(atlas,125,190,502,300,-75,-60,200.8,120)
        c.translate(-74,-13)
        c.rotate(.22*sin(stroke-.84))
        c.drawImage(atlas,0,190,130,300,-51,-47,52,120)
      }
    } else for (const f of scene.school) {
      const beat = t*f.rate + f.phase
      const surge = kind === 'shrimp' ? 13*sin(beat)**7 : 6*sin(beat)
      c.save()
      c.translate(f.x*offset/size + surge, f.y*74 + 6*cos(beat))
      c.scale(f.size,f.size)
      c.globalAlpha *= Math.min(1,.34+.64*f.size)
      if (kind === 'jelly') {
        c.translate(0,(.5-u)*h*.32 + 5*cos(beat*2))
        c.rotate(-.27 + .12*cos(beat))
        if (ready) {
          const pulse = sin(beat*2)
          c.drawImage(atlas,627,0,627,627,-40-3*pulse,-31,80+6*pulse,80-6*pulse)
        } else jelly(c,beat)
      } else if (kind === 'shrimp') {
        c.rotate(.16*sin(beat*4))
        if (ready) {
          const length = [42,32,51][scene.variant]
          c.globalAlpha *= [.86,.58,.68][scene.variant]
          c.drawImage(atlas,0,627,627,627,-length/2,-length/2,length,length)
        }
        else shrimp(c,beat,scene.variant)
      } else {
        c.rotate(.09*cos(beat*1.5))
        if (ready) {
          c.drawImage(atlas,763,810,491,253,-9,-6,24,12)
          c.drawImage(atlas,627,810,138,253,-15,-6,6.6,12+1.5*sin(beat*9))
        } else fish(c,beat*9)
      }
      c.restore()
    }
    c.restore()
  }
}
