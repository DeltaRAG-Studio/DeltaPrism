import { motion } from 'motion/react'
import { Layers, UserRound, ShieldCheck, LockKeyhole } from 'lucide-react'

export function SeedScene({ step, zh }: { step: number; zh: boolean }) {
  const Icon = [Layers, UserRound, ShieldCheck][step]
  return (
    <svg viewBox="0 0 540 410" className="h-full w-full">
      <defs>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#ebfff1" /><stop offset="1" stopColor="#52dfbb" />
        </linearGradient>
        <pattern id="grid" width="56" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 0L56 28M56 0L0 28" stroke="#88ffda" strokeOpacity=".13" />
        </pattern>
      </defs>
      <rect width="540" height="410" fill="url(#grid)" />
      {[0,1].map(n => (
        <g key={n} transform={`translate(${142+n*256} 235)`}>
          {[2,1,0].map(layer => (
            <motion.g key={layer} initial={{ opacity: 0, y: -70 }}
              animate={{ opacity: 1, y: layer * (step === 2 ? 19 : 29) }}
              transition={{ type: 'spring', damping: 17, delay: .12 * (2-layer) }}>
              <path d="M-108 0v9L0 64l108-55V0" fill="#11564e" stroke="#99f4d8"/>
              <path d="M-108 0 0-55 108 0 0 55Z" fill={layer || (n && step) ? '#14615c' : 'url(#glass)'}
                stroke="#c1fff4" strokeWidth="1.5"/>
            </motion.g>
          ))}
          <text y="5" fill={n && step ? '#ceffea' : '#054839'} fontSize="16" textAnchor="middle">
            {n ? (zh ? '工程组' : 'Engineering') : (zh ? '设计组' : 'Design')}
          </text>
        </g>
      ))}
      <motion.g animate={{ x: step ? 142 : 270, y: step ? 115 : 81 }}
        transition={{ type: 'spring', stiffness: 95, damping: 16 }}>
        <circle r="39" fill="#eaffef" />
        <Icon x="-18" y="-18" size={36} stroke="#096052"/>
      </motion.g>
      <motion.path key={step} d={step ? 'M142 155V220' : 'M270 120V145L142 210M270 145L398 210'}
        stroke="#a2ffe4" strokeWidth="3" fill="none" initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }} transition={{ duration: .65 }}/>
      {step === 2 && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <LockKeyhole x="382" y="126" size={32} color="#c0ffe2"/>
        <path d="M207 126H345" strokeDasharray="5 6" stroke="#abffde"/>
      </motion.g>}
    </svg>
  )
}
