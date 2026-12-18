import type { EditorialPost, PostCategory } from '@/lib/content/posts'

const palettes = {
  mist: ['#ebe7ff','#91c8ff','#f4bdcc','#7775d7'],
  sunrise: ['#ffedcd','#ff9981','#fbeab3','#ba6385'],
  ocean: ['#c5fbf4','#58d6cd','#82baff','#2358b0'],
  dusk: ['#221e51','#795eef','#ffc1b6','#358ada'],
}
const styles = Object.keys(palettes) as Array<keyof typeof palettes>

function motif(category: PostCategory, i: number) {
  switch (category) {
    case 'product':
      return <rect x={214+i*6} y={65+i*5} width="254" height="254" rx="38" transform="rotate(-24 400 250)" />
    case 'organization':
      return <circle cx={328+144*Math.cos(i*Math.PI/12)} cy={250+48*Math.sin(i*Math.PI/12)} r={104+i*2} />
    case 'science':
      return <ellipse cx="400" cy="250" rx="246" ry="76" transform={`rotate(${i*7.5} 400 250)`} />
    case 'publication':
      return <path d={`M175 ${148+i*8} Q350 ${96+i*9} 400 ${195+i*8} Q460 ${96+i*9} 625 ${148+i*8}`} />
    case 'research':
      return <path d={`M-50 ${300+i*7} C240 ${400-i*11} 300 ${-170+i*31} 500 ${200+i*6} S740 ${430-i*18} 860 ${140+i*6}`} />
  }
}

export function PostCover({ post, className }: {
  post: Pick<EditorialPost,'slug'|'category'|'cover'|'coverStyle'>
  className: string
  compact?: boolean
}) {
  if (post.cover) return <img alt="" src={post.cover} className={className + ' object-cover'} />
  let seed = 2166136261
  for (const char of post.slug) seed = Math.imul(seed ^ char.charCodeAt(0),16777619) >>> 0
  const style = post.coverStyle && post.coverStyle !== 'auto' ? post.coverStyle : styles[seed%4]
  const [base,a,b,c] = palettes[style]
  const angle = (seed >>> 8)%360
  const x = 20 + (seed >>> 12)%60
  const background = `radial-gradient(ellipse 66% 80% at ${x}% 0%, ${b}, transparent),
    radial-gradient(ellipse 65% 90% at ${100-x}% 100%, ${a}, transparent),
    linear-gradient(${angle}deg,${base},${c})`
  return <div aria-hidden="true" className={'relative overflow-hidden '+className} style={{ background }}>
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"
      fill="none" stroke="white" strokeWidth="1.45" strokeOpacity=".53">
      <g transform={`translate(${x-50} 0) rotate(${angle%36-18} 400 250)`}>
        {Array.from({ length: 24 }, (_,i) => <g key={i} opacity={.3+.7*Math.sin(i*Math.PI/24)}>{motif(post.category,i)}</g>)}
      </g>
    </svg>
  </div>
}
