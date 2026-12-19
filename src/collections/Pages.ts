import { demo } from '../lib/preset'
import { presetPath, presetPages } from '../config/preset-pages'
import { publishedOrStaff, staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    preview: doc => typeof doc.slug !== 'string' || doc._status !== 'published' ? null : (demo && presetPath(doc.slug)) || '/p/' + encodeURIComponent(doc.slug),
    description: demo ? '普通页面地址为 /p/slug。Deltropy 预设页面使用原有网址，预设页需下线时请取消发布，在富文本区块中编辑各语言内容，发布后生效。' : '页面发布后可在 /p/slug 查看。',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: publishedOrStaff,
    create: staff,
    update: staff,
    delete: args => !staff(args) ? false : demo
      ? { slug: { not_in: Object.keys(presetPages).map(key => 'deltropy-' + key) } }
      : true,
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
      access: { update: ({doc}) => !demo || !doc?.slug || !presetPath(doc.slug) },
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        {
          slug: 'hero',
          labels: { singular: 'Hero', plural: 'Heroes' },
          fields: [
            { name: 'headline', type: 'text', required: true, localized: true },
            { name: 'subheadline', type: 'textarea', localized: true },
            { name: 'primaryLabel', type: 'text', localized: true },
            { name: 'primaryHref', type: 'text' },
            { name: 'secondaryLabel', type: 'text', localized: true },
            { name: 'secondaryHref', type: 'text' },
          ],
        },
        {
          slug: 'stickyStage',
          labels: { singular: 'Sticky 3D Stage', plural: 'Sticky 3D Stages' },
          fields: [
            { name: 'eyebrow', type: 'text', localized: true },
            { name: 'heading', type: 'text', required: true, localized: true },
            { name: 'stat', type: 'text' },
            { name: 'caption', type: 'textarea', localized: true },
            {
              name: 'form',
              type: 'select',
              defaultValue: 'helix',
              options: [
                { label: 'Double Helix', value: 'helix' },
                { label: 'Document Planes', value: 'planes' },
                { label: 'Triangular Prism', value: 'prism' },
              ],
            },
          ],
        },
        {
          slug: 'richContent',
          labels: { singular: 'Editorial Content', plural: 'Editorial Contents' },
          fields: [
            { name: 'content', type: 'richText', localized: true },
          ],
        },
      ],
    },
  ],
}
