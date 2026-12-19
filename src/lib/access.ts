import type { Access } from 'payload'

type SessionUser = { id?: number | string | null; role?: string | null } | null | undefined

export function isAdminUser(user: SessionUser) {
  return Boolean(user && (user.role === 'admin' || user.id === 1))
}

export function isStaffUser(user: SessionUser) {
  return Boolean(user && (user.id === 1 || user.role === 'admin' || user.role === 'editor'))
}

export const staff: Access = ({ req }) => isStaffUser(req.user)
export const admin: Access = ({ req }) => isAdminUser(req.user)

export const publishedOrStaff: Access = ({ req }) =>
  isStaffUser(req.user) ? true : { _status: { equals: 'published' } }

export const listedOrStaff: Access = ({ req }) =>
  isStaffUser(req.user) ? true : { listed: { equals: true } }
