import { settings } from '@/lib/public-content'
import { PublicOptions } from '@/components/site-options'
import type { Metadata } from 'next'
import { brand } from '@/config/brand'
import React from 'react'
import { SiteProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

export const dynamic = 'force-dynamic'
export async function generateMetadata(): Promise<Metadata> {
  const s = await settings()
  return {
    title: s.title || `${s.organization || brand.name} — Open Research & Developer Tools`,
    description: s.description || `${s.organization || brand.name} builds open tools for evolving knowledge.`,
    icons: {
      icon: s.icon || brand.icon,
      apple: brand.touch,
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const s = await settings()
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning style={{
      '--brand-font': brand.font,
      '--light-accent': s.lightAccent || brand.light.accent,
      '--light-panel': brand.light.panel,
      '--light-end': brand.light.end,
      '--dark-accent': s.darkAccent || brand.dark.accent,
      '--dark-panel': brand.dark.panel,
      '--dark-end': brand.dark.end,
    } as React.CSSProperties}>
      <body>
        <SiteProvider>
          <PublicOptions value={s}>
            <SmoothScroll />
            <SiteHeader />
            {children}
            <SiteFooter />
          </PublicOptions>
        </SiteProvider>
      </body>
    </html>
  )
}
