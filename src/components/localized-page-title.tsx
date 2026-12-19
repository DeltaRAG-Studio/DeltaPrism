'use client'

import type { Locale } from '@/lib/i18n'
import { useSite } from './theme-provider'

export function LocalizedPageTitle({ titles }: { titles: Partial<Record<Locale,string>> }) {
  const { locale } = useSite()
  const title = titles[locale] || (locale.startsWith('zh') && titles['zh-CN']) || titles.en
  return title ? <span hidden data-page-title>{title}</span> : null
}
