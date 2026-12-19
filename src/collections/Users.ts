import { admin, isAdminUser, isStaffUser, staff } from '../lib/access'
import type { Access, CollectionConfig } from 'payload'

const createUser: Access = async ({ req }) => {
  if (isAdminUser(req.user)) return true
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
  if (totalDocs === 0) return true
  const settings = await req.payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })
  return Boolean(settings.allowMemberRegistration)
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    admin: ({ req }) => isStaffUser(req.user),
    read: staff,
    create: createUser,
    update: ({ req, id }) => Boolean(admin({ req }) || (req.user && String(req.user.id) === String(id))),
    delete: admin,
  },
  hooks: {
    beforeChange: [async ({ data, req, operation }) => {
      if (operation !== 'create' || isAdminUser(req.user)) return data
      const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
      // A fresh installation can start at a sequence value other than 1.
      if (totalDocs === 0 && data.role !== 'member') return { ...data, role: 'admin' }
      return { ...data, role: 'member' }
    }],
    afterChange: [async ({ doc, req }) => {
      if (doc.role !== 'member') return doc
      const existing = await req.payload.find({
        collection: 'members',
        depth: 0,
        limit: 1,
        overrideAccess: true,
        req,
        where: { account: { equals: doc.id } },
      })
      if (existing.totalDocs === 0) {
        const fallback = typeof doc.email === 'string' ? doc.email.split('@')[0] : 'Member'
        await req.payload.create({
          collection: 'members',
          overrideAccess: true,
          req,
          data: {
            account: doc.id,
            name: typeof doc.name === 'string' && doc.name.trim() ? doc.name.trim() : fallback,
            listed: true,
          },
        })
      }
      return doc
    }],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      access: { update: ({ req }) => isAdminUser(req.user) },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Member', value: 'member' },
      ],
    },
  ],
}
