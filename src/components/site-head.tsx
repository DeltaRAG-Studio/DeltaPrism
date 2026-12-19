'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useSite } from './theme-provider'
import { useOptions } from './site-options'
import { homeTitle, pageTitle, siteTitle } from '@/lib/site-metadata'

export function SiteHead({ demo, lightIcon, darkIcon }: {
  demo: boolean
  lightIcon?: string
  darkIcon?: string
}) {
  const { locale, resolvedTheme } = useSite()
  const { s } = useOptions()
  const path = usePathname()
  useEffect(() => {
    const site = siteTitle(s, locale, demo)
    const page = demo && (path === '/organization' || path.startsWith('/developers/')) ? '' : pageTitle(path, s, locale)
    const update = () => {
      const marker = Array.from(document.querySelectorAll<HTMLElement>('[data-page-title]'))
        .find(node => node.parentElement?.getClientRects().length)
      const heading = Array.from(document.querySelectorAll<HTMLElement>('main h1, article h1'))
        .find(node => node.getClientRects().length)
      const current = page || (path !== '/' ? (marker || heading)?.textContent?.trim() : '')
      const title = path === '/' ? homeTitle(s, locale, demo) : current && current !== site ? current + ' — ' + site : site
      if (document.title !== title) document.title = title
    }
    update()
    let frame = 0
    const observer = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; update() })
    })
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })
    if (!page && path !== '/') observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [demo, locale, path, s])

  useEffect(() => {
    const icon = resolvedTheme === 'dark' ? darkIcon || lightIcon : lightIcon || darkIcon
    if (!icon) return
    const apply = () => {
      let links = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'))
      if (!links.length) {
        const link = document.createElement('link')
        link.rel = 'icon'
        document.head.append(link)
        links = [link]
      }
      for (const link of links) {
        if (link.getAttribute('href') !== icon) link.setAttribute('href', icon)
        if (link.hasAttribute('media')) link.removeAttribute('media')
      }
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, {childList:true, subtree:true, attributes:true, attributeFilter:['href','media']})
    return () => observer.disconnect()
  }, [path, resolvedTheme, lightIcon, darkIcon])

  return null
}
