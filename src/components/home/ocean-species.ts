type Context = CanvasRenderingContext2D
const { sin, cos, PI } = Math

export function whale(c: Context, t: number) {
  const beat = sin(t * 1.15)
  const tail = 19 * beat
  const shade = c.createLinearGradient(0,-22,0,20)
  shade.addColorStop(0, '#4d97af')
  shade.addColorStop(.24, '#0b4968')
  shade.addColorStop(.8, '#052942')
  shade.addColorStop(1, '#82afba')
  c.fillStyle = shade
  c.beginPath()
  c.moveTo(92,-1)
  c.bezierCurveTo(85,-18,47,-28,1,-17)
  c.quadraticCurveTo(-22,-12,-30,-16)
  c.lineTo(-27,-11)
  c.quadraticCurveTo(-61,tail-1,-85,tail-2)
  c.quadraticCurveTo(-95,tail-13,-113,tail-12)
  c.lineTo(-101,tail)
  c.lineTo(-112,tail+8)
  c.quadraticCurveTo(-98,tail+12,-84,tail+2)
  c.bezierCurveTo(-33,tail+5,-1,22,44,19)
  c.quadraticCurveTo(85,17,92,-1)
  c.fill()
  c.beginPath()
  c.moveTo(36,7)
  c.quadraticCurveTo(5,35+beat*6,-21,34+beat*9)
  c.quadraticCurveTo(-12,23+beat*6,22,5)
  c.fillStyle = '#073451'
  c.fill()
  c.beginPath()
  c.arc(62,2,1.3,0,2*PI)
  c.fillStyle = '#acd9dd'
  c.fill()
}

export function shrimp(c: Context, t: number, variant: number) {
  c.strokeStyle = ['#ffc49a','#bdfafa','#ff8d78'][variant]
  c.lineWidth = .75
  c.beginPath()
  for (const sign of [-1,1]) {
    c.moveTo(7,-2)
    c.quadraticCurveTo(22,-12+sign*5,29,sign*6+sin(t*3)*3)
  }
  c.stroke()
  c.fillStyle = c.strokeStyle
  for (let i=0; i<7; i++) {
    const x = 6 - i*2.7
    const y = (i-2)**2*.36-3 + sin(t*5-i*.45)*i*.25
    c.beginPath()
    c.ellipse(x,y, i ? 1.9 : 4,3-i*.26,-.3,0,2*PI)
    c.fill()
    c.beginPath()
    c.moveTo(x,y)
    c.lineTo(x-3+2*sin(t*8+i),y+5)
    c.stroke()
    if (i===6) {
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x-6,y-2)
      c.lineTo(x-3,y+4)
      c.fill()
    }
  }
  c.fillStyle = '#102c41'
  c.beginPath()
  c.arc(8,-2,1,0,PI*2)
  c.fill()
}

export function jelly(c: Context, t: number) {
  const pulse = sin(t*2.3)
  c.translate(0, -pulse*5)
  c.strokeStyle = '#abdbffa6'
  for (let i=-4; i<=4; i++) {
    c.lineWidth = i%2 ? .75 : 1.7
    c.beginPath()
    c.moveTo(i*3,0)
    for (let j=1; j<=38+11*cos(i*4); j++) {
      c.lineTo(i*3 + j*.09*sin(j*.2-t*2+i) + j*.24, j)
    }
    c.stroke()
  }
  c.scale(1+.12*pulse,1-.15*pulse)
  const moon = c.createRadialGradient(0,-6,0,0,-6,21)
  moon.addColorStop(0,'#f0b4ff')
  moon.addColorStop(.65,'#82e1ff80')
  moon.addColorStop(1,'#c7ffff')
  c.fillStyle = moon
  c.beginPath()
  c.moveTo(-19,2)
  c.bezierCurveTo(-20,-26,20,-26,19,2)
  for(let i=19;i>-19;i-=7.6) c.quadraticCurveTo(i-3.8,6,i-7.6,2)
  c.fill()
  c.stroke()
}
