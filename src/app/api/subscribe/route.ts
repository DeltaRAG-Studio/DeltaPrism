import { NextResponse } from 'next/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; locale?: string }
    const email = body.email?.trim().toLowerCase()
    const locale = body.locale || 'en'

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    // Attempt to persist to Payload CMS (PostgreSQL) when DATABASE_URL is reachable.
    if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('build:build')) {
      try {
        const [{ getPayload }, { default: config }] = await Promise.all([
          import('payload'),
          import('@payload-config'),
        ])
        const payload = await getPayload({ config })
        await payload.create({
          collection: 'subscribers',
          data: { email, locale, active: true },
        })
      } catch {
        // Duplicate subscriber or offline DB in local preview — still return 200 gracefully.
      }
    }

    return NextResponse.json({ ok: true, email })
  } catch {
    return NextResponse.json({ error: 'Malformed request' }, { status: 400 })
  }
}
