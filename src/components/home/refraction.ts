// Refract two neighboring bundles through different surface normals.
// Their separation at the focal plane controls the intensity of the glint.
export function refraction(c: CanvasRenderingContext2D, sun: number, w: number, h: number, t: number, aim: number, strength=1) {
  const { sin, cos, atan, tan, asin, exp, PI } = Math
  const depth = h * (.47 + .035 * sin(t * .57))
  const slope = .21 * sin(t * .68) + .17 * cos(t * .43) + .13 * aim
  const incident = atan((w * .31 - sun) / depth * 1.42)
  const refract = (normal: number) => tan(normal + asin(sin(incident - normal) / 1.333))
  const x = sun + depth * refract(slope)
  const separation = .072 + refract(slope - .175 * sin(t * .89)) - refract(slope)
  const focus = exp(-((separation * 27) ** 2))
  const r = Math.min(w, h) * .23
  c.save()
  c.translate(x, depth)
  c.rotate(-atan(refract(slope)))
  c.scale(1, 1.32)
  const arc = c.createRadialGradient(0, -r, 0, 0, -r, r * 1.25)
  arc.addColorStop(.59, 'transparent')
  arc.addColorStop(.73, '#708fff')
  arc.addColorStop(.78, '#70ffed')
  arc.addColorStop(.84, '#ffe49a')
  arc.addColorStop(.90, '#ff817d')
  arc.addColorStop(1, 'transparent')
  c.fillStyle = arc
  // Feather the visible portion instead of drawing a complete rainbow ring.
  for (let i = -36; i < 36; i++) {
    c.globalAlpha = strength * (.015 + .085 * focus) * cos((i + .5) * PI / 72) ** 2
    c.beginPath()
    c.moveTo(0, -r)
    c.arc(0, -r, r * 1.25, PI / 2 + i * .027, PI / 2 + (i + 1) * .027)
    c.fill()
  }
  if (focus > .5) {
    c.globalAlpha = strength * (focus - .5) * .93
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, r * .34)
    glow.addColorStop(0, '#fffee6')
    glow.addColorStop(.18, '#b8f4ff66')
    glow.addColorStop(1, 'transparent')
    c.fillStyle = glow
    c.fillRect(-r * .34, -r * .34, r * .68, r * .68)
  }
  c.restore()
}

// Sample an air-to-water interface across the moving aperture. Project the
// refracted bundles into the image plane and attenuate them by distance.
const bands = [
  [1.331, '#ff925f', 235],
  [1.335, '#7cffe1', 305],
  [1.341, '#659fff', 335],
] as const

export function createDoorRays() {
  // A small light buffer integrates nearby rays before compositing. Its size
  // is independent of the screen and camera zoom.
  const buffer=document.createElement('canvas')
  buffer.width=420
  buffer.height=360
  const c=buffer.getContext('2d')
  return (target:CanvasRenderingContext2D,x:number,y:number,scale:number,t:number,open:number)=>{
    if (!c) return
    c.clearRect(0,0,420,360)
    c.save()
    c.translate(210,180)
    c.scale(.5,.5)
    scatter(c,t,open)
    c.restore()
    target.save()
    // WebKit can saturate additive draws at sub-byte alpha. Fade the completed layer once.
    target.globalAlpha=open
    target.globalCompositeOperation='screen'
    target.filter='blur(3px)'
    target.drawImage(buffer,x-420*scale,y-360*scale,840*scale,720*scale)
    target.restore()
  }
}

function scatter(c:CanvasRenderingContext2D,t:number,open:number) {
  const {sin,cos,asin,PI}=Math
  c.globalCompositeOperation='lighter'
  const aperture=1-cos(open*PI/2)
  for (const side of [-1,1]) for (let i=0;i<44;i++) {
    const u=i/43
    const ripple=sin(10*u+t*.62+.69*side)+.47*sin(24*u-t*.84+side)+.21*cos(56*u+t+side)
    const normal=.18*ripple
    const incidence=(u-.54)*2.22-normal
    const energy=.52+.25*cos(u*21+t*.47)+.18*sin(u*55-t*.81)
    const startX=side*28*aperture
    const startY=(u-.5)*158+7*ripple
    for (const [index,color,distance] of bands) {
      const angle=normal+asin(sin(incidence)/index)-.26
      const reach=distance*(.43+.4*aperture)*(.81+.24*ripple)
      c.save()
      c.translate(startX,startY)
      c.scale(side,1)
      c.rotate(angle)
      const beam=c.createLinearGradient(0,0,reach,0)
      beam.addColorStop(0,'transparent')
      beam.addColorStop(.14,color+'ad')
      beam.addColorStop(.46,color+'60')
      beam.addColorStop(.61,color+'bf')
      beam.addColorStop(.84,color+'21')
      beam.addColorStop(1,'transparent')
      c.fillStyle=beam
      for (const width of [9,20,37]) {
        c.globalAlpha=.032*energy
        c.beginPath()
        c.moveTo(0,-width*.4)
        c.lineTo(reach,-width)
        c.lineTo(reach,width)
        c.lineTo(0,width*.4)
        c.fill()
      }
      // Colour separation is most visible where neighboring rays converge.
      if (aperture < .025) { c.restore(); continue }
      const focus=reach*(.54+.07*sin(8*u+t*.51))
      const caustic=c.createRadialGradient(focus,0,0,focus,0,21)
      caustic.addColorStop(0,color)
      caustic.addColorStop(1,'transparent')
      c.fillStyle=caustic
      c.globalAlpha=.16*energy*aperture
      c.fillRect(focus-21,-21,42,42)
      c.restore()
    }
  }
}
