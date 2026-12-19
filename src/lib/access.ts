import type { Access } from 'payload'

export const staff: Access = ({ req }) => Boolean(req.user)
export const admin: Access = ({ req }) => req.user?.role === 'admin' || req.user?.id === 1

export const publishedOrStaff: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }

export const listedOrStaff: Access = ({ req }) =>
  req.user ? true : { listed: { equals: true } }
