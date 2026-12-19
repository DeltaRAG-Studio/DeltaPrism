import { getPayload } from 'payload'
import config from '@/payload.config'
import { inviteCodeAccepted, normalizeMemberRegistration } from '@/lib/member-registration'

export const runtime = 'nodejs'

const failure = (error: string, status: number) => Response.json({ error }, { status })

export async function POST(request: Request) {
  if (!process.env.DATABASE_URL) return failure('unavailable', 503)
  const body = await request.json().catch(() => null)
  try {
    const client = await getPayload({ config })
    const settings = await client.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })
    if (!settings.allowMemberRegistration) return failure('registration_closed', 403)

    const parsed = normalizeMemberRegistration(body)
    if (!parsed.ok) return failure(parsed.error, 400)
    const { name, email, password, inviteCode } = parsed.value
    if (settings.requireRegistrationInvite && !inviteCodeAccepted(inviteCode, settings.registrationInviteCode)) {
      return failure('invalid_invite', 400)
    }

    const existing = await client.find({
      collection: 'users',
      depth: 0,
      limit: 1,
      overrideAccess: true,
      where: { email: { equals: email } },
    })
    if (existing.totalDocs > 0) return failure('email_taken', 409)

    const pending = Boolean(settings.requireRegistrationApproval)
    await client.create({
      collection: 'users',
      overrideAccess: true,
      data: { name, email, password, role: 'member', approvalStatus: pending ? 'pending' : 'approved' },
    })
    return Response.json({ ok: true, pending }, { status: 201 })
  } catch (error) {
    if ((error as { code?: string } | null)?.code === '23505') return failure('email_taken', 409)
    console.error('Member registration failed', error instanceof Error ? error.message : 'unknown error')
    return failure('registration_failed', 500)
  }
}
