import { NextResponse, type NextRequest } from 'next/server'
import { demo } from './lib/preset'

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.replace(/\/$/,'') === '/organization/members') return NextResponse.next()
  if (!demo) return new NextResponse('Page not found', {status:404})
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/logo.svg', '/logo-dark.svg', '/deltropy.svg', '/deltropy-dark.svg', '/deltropy-ocean.webp',
    '/favicon.svg', '/favicon-dark.svg', '/favicon.ico', '/favicon-32.png', '/apple-touch-icon.png',
    '/deltarag.svg', '/deltarag-touch.png', '/poster.jpg', '/promo/:path*', '/marine.webp', '/ocean-clear.webp',
    '/product/:path*', '/products/:path*', '/organization/:path*',
    '/changelog/:path*', '/experiments/:path*', '/developers/:path*',
  ],
}
