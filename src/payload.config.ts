import { VaultJobs } from './collections/VaultJobs'
import { SiteSettings } from './collections/SiteSettings'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Pages } from './collections/Pages'
import { Announcements } from './collections/Announcements'
import { Subscribers } from './collections/Subscribers'
import { Webhooks } from './collections/Webhooks'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    components: {
      beforeNavLinks: ['/components/admin/vault-manager#VaultManager'],
      beforeDashboard: ['/components/admin/vault-manager#VaultDashboard'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — DeltaPrism',
    },
  },
  globals: [SiteSettings],
  collections: [Users, VaultJobs, Media, Posts, Pages, Announcements, Subscribers, Webhooks],
  editor: lexicalEditor(),
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: '简体中文', code: 'zh-CN' },
      { label: '繁體中文', code: 'zh-TW' },
      { label: '日本語', code: 'ja' },
      { label: 'Deutsch', code: 'de' },
      { label: 'Français', code: 'fr' },
      { label: 'Español', code: 'es' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  secret: process.env.PAYLOAD_SECRET || 'deltaprism-dev-secret-replace-in-production',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    push: process.env.NODE_ENV !== 'production',
  }),
  sharp,
})
