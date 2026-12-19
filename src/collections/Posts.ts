import { announce } from '../lib/mailer'
import { notifyWebhooks } from '../lib/webhooks'
import { siteUrl } from '../lib/preset'
import { isStaffUser, staff } from '../lib/access'
import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

const notifyPost: CollectionAfterChangeHook = async ({ doc, previousDoc, req, context }) => {
  if (doc._status !== 'published' || previousDoc?._status === 'published' || context.seed) return
  const settings = await req.payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const title = typeof doc.title === 'string' ? doc.title : ''
  await notifyWebhooks(req.payload, {
    event: 'post.published',
    title,
    summary: typeof doc.excerpt === 'string' && doc.excerpt ? doc.excerpt : title,
    url: siteUrl(settings) + '/news/' + encodeURIComponent(doc.slug),
    publishedAt: doc.publishedAt || doc.updatedAt || new Date().toISOString(),
  })
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  hooks: { afterChange: [announce, notifyPost] },
  admin: {
    useAsTitle: 'title',
    preview: doc => typeof doc.slug !== 'string' || doc._status !== 'published' ? null : '/news/' + encodeURIComponent(doc.slug),
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req }) => isStaffUser(req.user) ? true : { _status: { equals: 'published' } },
    create: staff,
    update: staff,
    delete: staff,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    { name: 'authors', type: 'relationship', relationTo: 'members', hasMany: true,
      label: '作者（按署名顺序选择）', admin: { position: 'sidebar' } },
    { name: 'author', label: '备用署名（未选择作者时使用）', type: 'text' },
    { name: 'readingMinutes', label: '阅读时间（分钟）', type: 'number', min: 1 },
    { name: 'tags', label: '标签', type: 'text', hasMany: true },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'product',
      options: [
        { label: 'Product', value: 'product' },
        { label: 'Organization', value: 'organization' },
        { label: 'Science', value: 'science' },
        { label: 'Research', value: 'research' },
        { label: 'Publication', value: 'publication' },
      ],
    },
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'coverStyle', type: 'select', label: '自动封面风格',
      admin: { description: '未上传自定义封面时，依文章主题与标识自动生成。' },
      options: [
        { label: '自动匹配', value: 'auto' }, { label: '柔雾', value: 'mist' },
        { label: '晨光', value: 'sunrise' }, { label: '深海', value: 'ocean' },
        { label: '暮色', value: 'dusk' },
      ],
    },
    { name: 'vaultMeta', type: 'textarea', admin: { hidden: true }, access: { read: ({req}) => isStaffUser(req.user) } },
    { name: 'vaultHash', type: 'text', admin: { hidden: true } },
    { name: 'vaultPath', type: 'text', label: 'Vault 内笔记路径', index: true },
    { name: 'aliases', type: 'text', hasMany: true, label: '笔记别名' },
    {
      name: 'cover', label: '自定义封面（优先）', filterOptions: { mimeType: { like: 'image/' } },
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'markdown', label: 'Markdown', type: 'textarea', localized: true,
      admin: { rows: 18, description: '当前语言优先渲染 Markdown，留空使用下方富文本。支持 [[笔记#标题|别名]]、![[附件]]、表格、mermaid 代码块、$行内公式$ 和 $$块公式$$。' },
    },
    {
      name: 'body',
      type: 'richText',
      localized: true,
    },
  ],
}
