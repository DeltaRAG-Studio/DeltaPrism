import { staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  labels: { singular: '订阅', plural: '订阅列表' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'locale', 'active', 'requested', 'createdAt'],
    description: '所有通过网站提交的订阅邮箱。已订阅的邮箱重复提交不会再次发送邮件。',
  },
  access: {
    read: staff,
    create: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    { name: 'token', type: 'text', hidden: true, index: true, access: { read: () => false } },
    { name: 'requested', type: 'date', label: '提交时间', admin: { readOnly: true } },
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
