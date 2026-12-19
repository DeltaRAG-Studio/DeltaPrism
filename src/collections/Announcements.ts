import { announcementHref, visibleAnnouncements } from '../lib/announcements'
import { syncAnnouncementNotice } from '../lib/announce'
import { isStaffUser, staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    useAsTitle: 'title',
    preview: () => '/',
    description: '启用后在首页显示。发布日期留空立即展示，未来日期到期后展示；取消启用即可下线。通知首次对访客可见时会触发已订阅的 Webhook。',
    defaultColumns: ['title', 'active', 'publishedAt'],
  },
  access: {
    read: ({ req }) => isStaffUser(req.user) ? true : visibleAnnouncements(),
    create: staff,
    update: staff,
    delete: staff,
  },
  hooks: {
    afterChange: [async ({ doc, req, context }) => {
      if (context.seed || context.announce) return
      await syncAnnouncementNotice(req.payload, doc, req)
    }],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'href',
      type: 'text',
      validate: (value: string | null | undefined) => !value || !!announcementHref(value) || '请输入站内路径或 HTTP/HTTPS 链接',
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'notifiedAt',
      type: 'date',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: '首次对访客可见并完成 Webhook 通知的时间。',
      },
      access: { update: () => false },
    },
  ],
}
