import { mediaDirectory } from '../lib/preset'
import { staff } from '../lib/access'
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: staff,
    update: staff,
    delete: staff,
  },
  upload: {
    staticDir: mediaDirectory,
    mimeTypes: ['image/*', 'video/*', 'audio/*', 'application/pdf', 'text/plain', 'text/csv', 'application/zip'],
  },
  fields: [
    { name: 'vaultHash', type: 'text', admin: { hidden: true } },
    { name: 'vaultPath', type: 'text', label: 'Vault 内附件路径', index: true },
    {
      name: 'alt',
      type: 'text',
      localized: true,
      required: true,
    },
  ],
}
