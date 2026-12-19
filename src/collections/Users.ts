import { admin, staff } from '../lib/access'
import type { Access, CollectionConfig } from 'payload'

const createUser: Access = async ({ req }) => {
  if (admin({ req })) return true
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
  return totalDocs === 0
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    read: staff,
    create: createUser,
    update: ({ req, id }) => Boolean(admin({ req }) || (req.user && String(req.user.id) === String(id))),
    delete: admin,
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
      access: { update: ({ req }) => req.user?.role === 'admin' || req.user?.id === 1 },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
    },
  ],
}
