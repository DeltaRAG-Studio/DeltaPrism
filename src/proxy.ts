import { NextResponse, type NextRequest } from 'next/server'
import { presetPath } from './config/preset-pages'
import { demo } from './lib/preset'

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, '')
  if (path === '/organization/members') return NextResponse.next()
  if (path.startsWith('/p/')) {
    if (!demo) return NextResponse.next()
    let slug = path.slice(3)
    try { slug = decodeURIComponent(slug) } catch {}
    const target = presetPath(slug)
    return target
      ? NextResponse.redirect(new URL(target + request.nextUrl.search, request.url), 308)
      : NextResponse.next()
  }
  if (!demo) return new NextResponse('Page not found', {status:404})
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/logo.svg', '/logo-dark.svg', '/deltropy.svg', '/deltropy-dark.svg', '/deltropy-ocean.webp',
    '/favicon.svg', '/favicon-dark.svg', '/favicon.ico', '/favicon-32.png', '/apple-touch-icon.png',
    '/deltarag.svg', '/deltarag-touch.png', '/poster.jpg', '/promo/:path*', '/marine.webp', '/ocean-clear.webp',
    '/product/:path*', '/products/:path*', '/organization/:path*',
    '/changelog/:path*', '/experiments/:path*', '/developers/:path*', '/p/:path*',
  ],
}
