import { staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'locale', 'active', 'createdAt'],
  },
  access: {
    read: staff,
    create: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    { name: 'token', type: 'text', hidden: true, index: true, access: { read: () => false } },
    { name: 'requested', type: 'date', admin: { readOnly: true } },
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'locale',
      type: 'text',
      defaultValue: 'en',
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
