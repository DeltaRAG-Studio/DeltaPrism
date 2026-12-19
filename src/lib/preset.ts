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
