import { seedPages } from './seed-pages'
import { reports } from '../lib/content/reports'
import { getPayload } from 'payload'
import config from '../payload.config'
import { EDITORIAL_POSTS } from '../lib/content/preset-posts'
import { seedBody } from '../lib/content/seed-body'

async function run() {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL before seeding.')
  const payload = await getPayload({ config })
  if (process.env.SITE_PRESET !== 'deltropy') {
    await payload.destroy()
    return
  }
  await seedPages(payload)
  let created = 0
  let filled = 0
  for (const post of [...EDITORIAL_POSTS, ...reports]) {
    const { docs } = await payload.find({
      collection: 'posts', where: { slug: { equals: post.slug } },
      limit: 1, locale: 'all', draft: true, depth: 0,
    })
    if (docs.length && post.markdown) continue
    let id = docs[0]?.id
    for (const locale of ['en', 'zh-CN'] as const) {
      const language = locale === 'en' ? 'en' : 'zh'
      const data = {
        title: post.title[language], excerpt: post.excerpt[language],
        ...(post.markdown ? { markdown: post.markdown[locale] } : { body: seedBody(post, language) }),
      }
      if (!id) {
        const saved = await payload.create({
          collection: 'posts', locale, context: {seed:true},
          data: {
            ...data, author: post.author, tags: post.tags, readingMinutes: post.readingMinutes, slug: post.slug, category: post.category, publishedAt: post.publishedAt,
            featured: Boolean(post.featured), _status: 'published',
          },
        })
        id = saved.id
        created++
        continue
      }
      // Only backfill an untouched sample. Keep drafts and editor changes intact.
      const existing = docs[0]
      if (existing) {
        if (existing._status !== 'published') continue
        const local = await payload.findByID({
          collection: 'posts', id, locale, fallbackLocale: false, depth: 0,
        })
        if (local.markdown || local.body || (local.title && local.title !== data.title) ||
          (local.excerpt && local.excerpt !== data.excerpt)) continue
      }
      await payload.update({ collection: 'posts', id, locale, data, context: {seed:true} })
      filled++
    }
  }
  console.log(`Created ${created} posts and populated ${filled} additional localized bodies.`)
  await payload.destroy()
}

await run().catch((err) => {
  console.error(err)
  process.exit(1)
})
