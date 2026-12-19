import { describe, expect, test } from 'vitest'
import { isAdminUser, isStaffUser } from '../../src/lib/access'
import { normalizeMemberRegistration } from '../../src/lib/member-registration'

describe('member registration input', () => {
  test('normalizes valid registration values', () => {
    expect(normalizeMemberRegistration({
      name: '  Ada Lovelace  ',
      email: '  Ada@Example.COM ',
      password: 'correct-horse',
    })).toEqual({
      ok: true,
      value: { name: 'Ada Lovelace', email: 'ada@example.com', password: 'correct-horse' },
    })
  })

  test('rejects invalid names, emails and passwords', () => {
    const valid = { name: 'Ada Lovelace', email: 'ada@example.com', password: 'correct-horse' }
    expect(normalizeMemberRegistration(null)).toEqual({ ok: false, error: 'invalid_name' })
    expect(normalizeMemberRegistration({ ...valid, name: ' A ' })).toEqual({ ok: false, error: 'invalid_name' })
    expect(normalizeMemberRegistration({ ...valid, email: 'ada@example' })).toEqual({ ok: false, error: 'invalid_email' })
    expect(normalizeMemberRegistration({ ...valid, password: 'short' })).toEqual({ ok: false, error: 'weak_password' })
  })
})

test('only admin and editor accounts are staff; public member accounts are not', () => {
  expect(isStaffUser(null)).toBe(false)
  expect(isStaffUser({ id: 7, role: 'member' })).toBe(false)
  expect(isStaffUser({ id: 1, role: 'editor' })).toBe(true)
  expect(isStaffUser({ id: 7, role: 'editor' })).toBe(true)
  expect(isStaffUser({ id: 7, role: 'admin' })).toBe(true)
  expect(isAdminUser({ id: 7, role: 'editor' })).toBe(false)
  expect(isAdminUser({ id: 1, role: 'member' })).toBe(true)
  expect(isAdminUser({ id: 7, role: 'admin' })).toBe(true)
})
