export const demo = process.env.SITE_PRESET === 'deltropy'
export const mediaDirectory = demo ? 'media' : 'media/prism'
export function validPublicUrl(value: string) {
  if (!/^https?:\/\//i.test(value)) return false
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password &&
      url.pathname === '/' && !url.search && !url.hash && !/[\s\\]/.test(value)
  } catch {
    return false
  }
}

export function siteUrl(settings?: { publicUrl?: string | null }) {
  const configured = settings?.publicUrl?.trim()
  if (configured && validPublicUrl(configured)) return new URL(configured).origin
  return (process.env.SITE_URL || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/+$/, '')
}

const DEFAULT_LOCAL_ORIGIN = /http:\/\/(?:localhost|127\.0\.0\.1):3000(?![0-9])/g

/** Replace the seeded local origin inside editable content with the configured public origin. */
export function replaceDefaultOrigin<T>(value: T, baseUrl: string): T {
  if (typeof value === 'string') return value.replace(DEFAULT_LOCAL_ORIGIN, baseUrl) as T
  if (Array.isArray(value)) return value.map((item) => replaceDefaultOrigin(item, baseUrl)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, replaceDefaultOrigin(item, baseUrl)]),
    ) as T
  }
  return value
}
