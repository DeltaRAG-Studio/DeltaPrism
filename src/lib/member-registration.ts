export type MemberRegistrationError = 'invalid_name' | 'invalid_email' | 'weak_password'

export interface MemberRegistrationInput {
  name: string
  email: string
  password: string
  inviteCode: string
}

const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/

export function normalizeMemberRegistration(
  body: unknown,
): { ok: true; value: MemberRegistrationInput } | { ok: false; error: MemberRegistrationError } {
  const raw = body && typeof body === 'object' ? body as Record<string, unknown> : {}
  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  if (name.length < 2 || name.length > 60) return { ok: false, error: 'invalid_name' }
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : ''
  if (email.length > 254 || !emailPattern.test(email)) return { ok: false, error: 'invalid_email' }
  const password = typeof raw.password === 'string' ? raw.password : ''
  if (password.length < 8 || password.length > 128) return { ok: false, error: 'weak_password' }
  const inviteCode = typeof raw.inviteCode === 'string' ? raw.inviteCode.trim() : ''
  return { ok: true, value: { name, email, password, inviteCode } }
}

export function parseInviteCodes(value: string | null | undefined) {
  return [...new Set((value ?? '').split(/[\n,;]+/).map(code => code.trim()).filter(Boolean))]
}

export function inviteCodeAccepted(input: string, configured: string | null | undefined) {
  const code = input.trim()
  return Boolean(code) && parseInviteCodes(configured).includes(code)
}
