'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import './choice.css'
import { Check, ChevronDown } from 'lucide-react'

interface Props<T extends string> {
  label: string
  value: T
  options: { value: T; label: string; glyph?: ReactNode; hint?: string }[]
  onChange: (choice: T) => void
  icon?: ReactNode
}

export function Choice<T extends string>({ label, value, options, onChange, icon }: Props<T>) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState<number | null>(null)
  const selected = Math.max(0, options.findIndex(item => item.value === value))
  const open = cursor !== null
  useEffect(() => {
    if (!open) return
    const dismiss = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setCursor(null)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])
  useEffect(() => {
    if (open) document.getElementById(id + cursor)?.scrollIntoView({ block: 'nearest' })
  }, [cursor, id, open])
  function choose(i: number) {
    onChange(options[i].value)
    setCursor(null)
    root.current?.querySelector('button')?.focus({ preventScroll: true })
  }
  return <div className="dp-choice relative inline-flex" ref={root}>
    <button type="button" role="combobox" aria-label={label} title={label + ' · ' + options[selected].label}
      aria-expanded={open} aria-controls={open ? id : undefined} aria-haspopup="listbox"
      aria-activedescendant={open ? id + cursor : undefined}
      className={icon ? 'dp-choice-icon grid size-10 place-items-center rounded-full' :
        'flex items-center gap-4 rounded-full border border-[var(--line)] px-4 py-2 text-sm'}
      onClick={() => setCursor(open ? null : selected)}
      onKeyDown={e => {
        if (e.key === 'Tab') return setCursor(null)
        const i = cursor ?? selected
        switch (e.key) {
          case 'ArrowDown': setCursor(open ? (i + 1) % options.length : selected); break
          case 'ArrowUp': setCursor(open ? (i + options.length - 1) % options.length : selected); break
          case 'Home': setCursor(0); break
          case 'End': setCursor(options.length - 1); break
          case 'Escape': if (!open) return; setCursor(null); break
          case 'Enter': case ' ': if (open) choose(i); else setCursor(selected); break
          default: return
        }
        e.preventDefault()
        e.stopPropagation()
      }}>
      {icon || <>{options[selected].label}<ChevronDown size={16} /></>}
    </button>
    {open && <div role="listbox" aria-label={label} id={id} data-lenis-prevent
      className={'dp-options ' + (icon ? 'right-0' : 'left-0')}>
      <div className="dp-choice-title" role="presentation">{label}</div>
      {options.map((item, i) => <div key={item.value} id={id+i} role="option" aria-selected={value === item.value}
        onMouseDown={e => e.preventDefault()} onMouseMove={() => setCursor(i)} onClick={() => choose(i)}
        data-cursor={cursor === i}>
        {item.glyph}{item.hint && <small aria-hidden="true">{item.hint}</small>}
        <span>{item.label}</span>{value === item.value && <Check size={15} strokeWidth={2.2} />}
      </div>)}
    </div>}
  </div>
}
