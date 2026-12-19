import { mediaTitle, mediaTypes } from '../lib/media-upload'
import { mediaDirectory } from '../lib/preset'
import { staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    components: { beforeList: ['/components/admin/media-upload#MediaUpload'] },
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize', 'createdAt'],
  },
  hooks: {
    beforeValidate: [({ data, req, originalDoc }) => {
      if (!data || (typeof data.alt === 'string' && data.alt.trim()) || (originalDoc?.id && data.alt === undefined)) return data
      const name = req.file?.name || data.filename || originalDoc?.filename
      if (typeof name === 'string' && name) data.alt = mediaTitle(name)
      return data
    }],
  },
  access: {
    read: () => true,
    create: staff,
    update: staff,
    delete: staff,
  },
  upload: {
    staticDir: mediaDirectory,
    mimeTypes: mediaTypes,
    bulkUpload: false,
  },
  fields: [
    { name: 'vaultHash', type: 'text', admin: { hidden: true } },
    { name: 'vaultPath', type: 'text', label: 'Vault 内附件路径', index: true },
    {
      name: 'alt',
      type: 'text',
      localized: true,
      required: true,
      label: '替代文本',
      admin: {
        description: '留空自动使用文件名，建议为图片填写具体描述。',
        components: { Field: '/components/admin/media-upload#MediaAlt' },
      },
    },
  ],
}
