import { useEffect, useState } from 'react'
import type { PublicAnnouncement } from '@/lib/announcements'

export function useAnnouncements(initial: PublicAnnouncement[]) {
  const [items, setItems] = useState(initial)
  useEffect(() => {
    setItems(initial)
    const controller = new AbortController()
    let pending = false
    async function refresh() {
      if (document.hidden || pending) return
      pending = true
      try {
        const response = await fetch('/api/home-notices', {
          cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        })
        if (!response.ok) return
        const data = await response.json()
        if (!controller.signal.aborted && Array.isArray(data)) setItems(data)
      } catch {
        // Keep the last successful list during network interruptions.
      } finally {
        pending = false
      }
    }
    const timer = window.setInterval(refresh, 30000)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      controller.abort()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [initial])
  return items
}
