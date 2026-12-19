import { presetPath } from '../config/preset-pages'
import { visibleAnnouncements, type PublicAnnouncement } from './announcements'
import { demo } from './preset'
import { vaultBody } from './content/vault-body'
import { reports, reportIndex } from './content/reports'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import type { Locale } from './i18n'
import type { Member, Post, SiteSetting } from '@/payload-types'
import { getAllEditorialPosts, getEditorialPost } from './content/preset-posts'
import type { EditorialPost } from './content/posts'

// Payload's local API returns locale maps for locale=all, but its generated fields describe one locale.
function localized<T>(value: T): Partial<Record<Locale, T>> {
  return value && typeof value === 'object' ? value as Partial<Record<Locale, T>> : {}
}

export const cms = cache(async () => process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('build:build@') ? getPayload({ config }) : null)
export const settings = cache(async (): Promise<Partial<SiteSetting>> => {
  const client = await cms()
  if (!client) return {}
  const doc = await client.findGlobal({ slug: 'site-settings', depth: 0 })
  // Invite codes are staff-only; never forward them into public client props.
  const publicSettings = { ...doc } as Partial<SiteSetting> & { registrationInviteCode?: unknown }
  delete publicSettings.registrationInviteCode
  return publicSettings
})

function profile(person: Member) {
  const {id,name,position,listed,avatar} = person
  return {id,name,position,listed,photo:typeof avatar === 'object' ? avatar?.url : null}
}

export async function members() {
  const client = await cms()
  if (!client) return []
  const {docs} = await client.find({collection:'members',depth:1,pagination:false,
    where:{listed:{equals:true}},sort:['priority','name']})
  return docs.map(person=>({...profile(person),bio:person.bio,website:person.website}))
}

export const pages = cache(async () => {
  const client = await cms()
  if (!client) return []
  const { docs } = await client.find({
    collection: 'pages', locale: 'all', pagination: false, depth: 0,
    where: { _status: { equals: 'published' } },
    select: { title: true, slug: true, description: true, updatedAt: true },
  })
  return docs.map(doc => {
    const title = localized(doc.title)
    const description = localized(doc.description)
    const en = title.en || title['zh-CN'] || doc.slug
    return {
      slug: doc.slug, path: demo && presetPath(doc.slug) || null, updatedAt: doc.updatedAt,
      title: { en, zh: title['zh-CN'] || en },
      description: { en: description.en || description['zh-CN'] || '', zh: description['zh-CN'] || description.en || '' },
    }
  })
})

export const articles = cache(async (): Promise<EditorialPost[]> => {
  const client = await cms()
  if (!client && !demo) return []
  if (!client) return [...getAllEditorialPosts(), ...reportIndex].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt))
  const { docs } = await client.find({
    collection: 'posts', locale: 'all', pagination: false, depth: 1, sort: '-publishedAt',
    select: { author: true, tags: true, readingMinutes: true, title: true, excerpt: true, slug: true, category: true, publishedAt: true, createdAt: true, updatedAt: true, featured: true, coverStyle: true, cover: true },
    where: { _status: { equals: 'published' } }, draft: false,
  })
  const org = (await settings()).organization || (demo ? 'Deltropy' : 'My Site')
  return docs.map(doc => {
    const sample = !demo ? undefined : getEditorialPost(doc.slug) ?? reportIndex.find(p => p.slug === doc.slug)
    const title = localized(doc.title)
    const summary = localized(doc.excerpt)
    const en = title.en || title['zh-CN'] || doc.slug
    const excerpt = summary.en || summary['zh-CN'] || ''
    return {
      updated: doc.updatedAt, issued: doc.publishedAt || doc.createdAt, slug: doc.slug, category: doc.category || 'product',
      publishedAt: (doc.publishedAt || doc.createdAt).slice(0,10),
      localizedTitles: title, title: { en, zh: title['zh-CN'] || en },
      excerpt: { en: excerpt, zh: summary['zh-CN'] || excerpt },
      author: doc.author || sample?.author || org, featured: !!doc.featured,
      tags: doc.tags ?? sample?.tags ?? [], accentHue: sample?.accentHue ?? 210,
      readingMinutes: doc.readingMinutes ?? sample?.readingMinutes ?? 1, relatedStudy: sample?.relatedStudy,
      sections: [], coverStyle: doc.coverStyle, cover: typeof doc.cover === 'object' ? doc.cover?.url : null,
    }
  })
})

export async function articleBody(slug: string) {
  const client = await cms()
  if (!client && !demo) return {}
  if (!client) return { markdown: reports.find(p => p.slug === slug)?.markdown }
  const { docs: [doc] } = await client.find({ collection: 'posts', locale: 'all', depth: 2, limit: 1,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] } })
  const authors = doc?.authors?.flatMap(person => typeof person === 'object' && person ? [profile(person)] : [])
  return { authors, body: localized<Post['body']>(doc?.body), ...await vaultBody(client, slug, await articles()) }
}

export const announcements = cache(async (): Promise<PublicAnnouncement[]> => {
  const client = await cms()
  if (!client) return []
  const { docs } = await client.find({
    collection: 'announcements', locale: 'all', pagination: false, depth: 0,
    where: visibleAnnouncements(), sort: ['-publishedAt','-createdAt'],
    select: {title:true,href:true},
  })
  return docs.map(doc => ({ id:doc.id, titles:localized(doc.title), href:doc.href }))
})
