'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  LOCALES,
  MESSAGES,
  resolveLocale,
  type Locale,
  type LocalePreference,
  type SiteMessages,
  type ThemePreference,
} from '@/lib/i18n'

interface SiteContextValue {
  localePref: LocalePreference
  locale: Locale
  setLocalePref: (value: LocalePreference) => void
  themePref: ThemePreference
  resolvedTheme: 'light' | 'dark'
  setThemePref: (value: ThemePreference) => void
  t: SiteMessages
}

const SiteContext = createContext<SiteContextValue | null>(null)

function readStored<T extends string>(key: string, allowed: readonly string[], fallback: T): T {
  try {
    const value = localStorage.getItem(`delta.${key}`)
    if (value && allowed.includes(value)) return value as T
  } catch {}
  return fallback
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [localePref, setLocalePrefState] = useState<LocalePreference>('auto')
  const [themePref, setThemePrefState] = useState<ThemePreference>('auto')
  const [systemDark, setSystemDark] = useState(false)
  const [browserTags, setBrowserTags] = useState<readonly string[]>(['en'])

  useEffect(() => {
    setLocalePrefState(readStored<LocalePreference>('language', ['auto', ...LOCALES], 'auto'))
    setThemePrefState(readStored<ThemePreference>('theme', ['auto', 'light', 'dark'], 'auto'))
    setBrowserTags(navigator.languages?.length ? navigator.languages : [navigator.language || 'en'])

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    setSystemDark(media.matches)
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const locale = useMemo(() => resolveLocale(localePref, browserTags), [localePref, browserTags])
  const resolvedTheme: 'light' | 'dark' = themePref === 'auto' ? (systemDark ? 'dark' : 'light') : themePref

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme
    document.documentElement.lang = locale
  }, [resolvedTheme, locale])

  const setLocalePref = (value: LocalePreference) => {
    setLocalePrefState(value)
    try {
      localStorage.setItem('delta.language', value)
    } catch {}
  }

  const setThemePref = (value: ThemePreference) => {
    setThemePrefState(value)
    try {
      localStorage.setItem('delta.theme', value)
    } catch {}
  }

  const value = useMemo<SiteContextValue>(
    () => ({
      localePref,
      locale,
      setLocalePref,
      themePref,
      resolvedTheme,
      setThemePref,
      t: MESSAGES[locale],
    }),
    [localePref, locale, themePref, resolvedTheme],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}
