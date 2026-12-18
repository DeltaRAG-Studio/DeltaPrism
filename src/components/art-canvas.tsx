'use client'

import React from 'react'

export type ArtVariant =
  | 'prism-aurora'
  | 'studio-horizon'
  | 'cli-obsidian'
  | 'seed-emerald'
  | 'drift-coral'
  | 'temporal-jade'
  | 'region-cobalt'

interface ArtCanvasProps {
  variant: ArtVariant
  className?: string
  compact?: boolean
}

const PALETTES: Record<ArtVariant, string> = {
  'prism-aurora':
    'radial-gradient(110% 90% at 15% 15%, #ff9a8b 0%, transparent 52%), radial-gradient(95% 85% at 85% 20%, #6c8cff 0%, transparent 55%), radial-gradient(90% 90% at 55% 95%, #a166ff 0%, transparent 60%), linear-gradient(135deg, #f6efe8 0%, #dbe4ff 100%)',
  'studio-horizon':
    'radial-gradient(95% 85% at 20% 20%, #3b82f6 0%, transparent 55%), radial-gradient(90% 80% at 85% 75%, #8b5cf6 0%, transparent 55%), radial-gradient(70% 70% at 60% 15%, #38bdf8 0%, transparent 50%), linear-gradient(145deg, #0b1224 0%, #162347 100%)',
  'cli-obsidian':
    'radial-gradient(85% 80% at 80% 15%, rgba(56,189,248,0.28) 0%, transparent 55%), radial-gradient(75% 75% at 15% 85%, rgba(52,211,153,0.24) 0%, transparent 55%), linear-gradient(145deg, #090b10 0%, #121722 100%)',
  'seed-emerald':
    'radial-gradient(95% 85% at 20% 25%, #34d399 0%, transparent 55%), radial-gradient(90% 85% at 85% 20%, #38bdf8 0%, transparent 52%), radial-gradient(85% 85% at 60% 90%, #818cf8 0%, transparent 55%), linear-gradient(145deg, #061816 0%, #0e2534 100%)',
  'drift-coral':
    'radial-gradient(95% 85% at 80% 20%, #ff6b6b 0%, transparent 52%), radial-gradient(95% 85% at 20% 85%, #f59e0b 0%, transparent 55%), radial-gradient(70% 70% at 45% 40%, #c084fc 0%, transparent 55%), linear-gradient(135deg, #fff1eb 0%, #fce7f3 100%)',
  'temporal-jade':
    'radial-gradient(95% 85% at 20% 20%, #10b981 0%, transparent 55%), radial-gradient(90% 85% at 85% 80%, #0ea5e9 0%, transparent 55%), radial-gradient(65% 65% at 65% 25%, #6ee7b7 0%, transparent 50%), linear-gradient(145deg, #071c1c 0%, #0f2e3a 100%)',
  'region-cobalt':
    'radial-gradient(95% 85% at 25% 20%, #2563eb 0%, transparent 55%), radial-gradient(90% 85% at 80% 75%, #06b6d4 0%, transparent 55%), linear-gradient(145deg, #0c1428 0%, #182b52 100%)',
}

export function ArtCanvas({ variant, className = '', compact = false }: ArtCanvasProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden select-none ${className}`}
      style={{ background: PALETTES[variant] }}
    >
      {/* Tactile film-grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")',
        }}
      />

      {/* Fill the card box, then center the graphic. h-full fails when a parent stretches the card. */}
      <div className="absolute inset-0 flex items-center justify-center p-5 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {variant === 'prism-aurora' && (
          <svg viewBox="0 0 320 220" className="h-auto max-h-[210px] w-full max-w-[300px] drop-shadow-2xl" aria-hidden="true">
            <defs>
              <linearGradient id="dp-prism-a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="dp-prism-b" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#f472b6" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <polygon points="160,18 272,188 48,188" fill="url(#dp-prism-a)" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
            <polygon points="160,18 272,188 160,144" fill="url(#dp-prism-b)" />
            <line x1="160" y1="18" x2="160" y2="144" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
            <line x1="48" y1="188" x2="160" y2="144" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" />
          </svg>
        )}

        {variant !== 'prism-aurora' && (
          <svg viewBox="0 0 300 200" aria-hidden="true"
            className={compact ? 'h-full max-h-44 w-full' : 'h-full max-h-80 w-full'}
            stroke="white" fill="none" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            {variant === 'studio-horizon' && (
              <g transform="rotate(-9 150 100)">
                {[0, 1, 2].map(i => <rect key={i} x={72+i*24} y={24+i*8} width="108" height="132" rx="12" fill="white" fillOpacity=".23" />)}
                <path d="M140 68h36m-36 16h68m-68 48h60m-60 16h30" />
                <rect x="136" y="98" width="76" height="18" rx="4" fill="#ffdb72" stroke="none" />
              </g>
            )}
            {variant === 'cli-obsidian' && (
              <g>
                <rect x="41" y="29" width="218" height="142" rx="17" fill="#060818" fillOpacity=".72" strokeOpacity=".44" />
                {[61,74,87].map(x => <circle key={x} cx={x} cy="48" r="3" fill="white" opacity=".65" />)}
                <path d="M41 64h218" opacity=".35" />
                <path d="M110 90l24 23-24 23m42 0h38" stroke="#76ffd8" strokeWidth="7" />
              </g>
            )}
            {variant === 'seed-emerald' && [0,1,2].map(i => (
              <path key={i} transform={`translate(0 ${-i*37})`} d="M52 137l98-43 98 43-98 43Z" fill="#bfffea" fillOpacity={.22+i*.2} />
            ))}
            {variant === 'drift-coral' && (
              <g stroke="#80304d">
                {[0,1,2].map(i => <g key={i} transform={`translate(${42+i*62} ${24+i*8})`}>
                  <rect width="92" height="130" rx="10" fill="white" fillOpacity=".8" strokeOpacity=".2" />
                  <path d="M16 28h42m-42 20h42m-42 20h42m-42 20h42m-42 20h42" opacity=".35" />
                  <path d={`M16 ${28+30*i}h42`} stroke="#eb4764" strokeWidth="9" />
                </g>)}
              </g>
            )}
            {variant === 'temporal-jade' && (
              <g>
                {[36,58,80].map(r => <circle key={r} cx="150" cy="100" r={r} opacity=".6" />)}
                <path d="M150 40v60l35 35" strokeWidth="5" />
                <circle cx="185" cy="135" r="7" fill="#91ffde" />
              </g>
            )}
            {variant === 'region-cobalt' && (
              <g>
                <rect x="60" y="30" width="180" height="140" rx="12" fill="white" fillOpacity=".16" />
                <path d="M80 54h72m-72 18h136M80 92h50m-50 18h50m-50 18h50m-50 18h50" opacity=".6" />
                <rect x="146" y="86" width="76" height="66" rx="5" stroke="#9dffff" strokeWidth="4" />
                <path d="M156 138l18-22 12 9 23-27" />
              </g>
            )}
          </svg>
        )}
      </div>
    </div>
  )
}
