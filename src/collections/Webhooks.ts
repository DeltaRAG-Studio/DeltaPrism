import type { CollectionConfig } from 'payload'

export const Webhooks: CollectionConfig = {
  slug: 'webhooks',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'channel', 'active', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'channel',
      type: 'select',
      required: true,
      defaultValue: 'custom',
      options: [
        { label: 'Slack', value: 'slack' },
        { label: 'Discord', value: 'discord' },
        { label: 'Feishu / Lark', value: 'feishu' },
        { label: 'Telegram', value: 'telegram' },
        { label: 'Custom JSON', value: 'custom' },
      ],
    },
    {
      name: 'url',
      type: 'text',
      required: true,
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'events',
      type: 'select',
      hasMany: true,
      defaultValue: ['post.published'],
      options: [
        { label: 'Post Published', value: 'post.published' },
        { label: 'Announcement Published', value: 'announcement.published' },
      ],
    },
  ],
}
