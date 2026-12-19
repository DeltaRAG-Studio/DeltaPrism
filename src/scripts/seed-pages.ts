import type { Payload } from 'payload'
import { pageData, presetPages } from '../config/preset-pages'
import { missingSettings } from '../config/deltropy-settings'

export async function seedPages(payload: Payload) {
  const current = await payload.findGlobal({ slug: 'site-settings', depth: 0, context: { rawSettings: true } })
  const data = missingSettings(current)
  if (Object.keys(data).length) {
    await payload.updateGlobal({ slug: 'site-settings', data, context: { seed: true } })
  }

  let created = 0
  for (const key of Object.keys(presetPages)) {
    const english = pageData(key, 0)
    const { totalDocs } = await payload.find({ collection: 'pages', draft: true, depth: 0,
      where: { slug: { equals: english.slug } }, limit: 1 })
    if (totalDocs) continue
    const saved = await payload.create({ collection: 'pages', locale: 'en', draft: true,
      data: { ...english, _status: 'draft' } })
    const chinese = pageData(key, 1)
    await payload.update({ collection: 'pages', id: saved.id, locale: 'zh-CN',
      data: { ...chinese, _status: 'published',
        layout: chinese.layout.map((block, i) => ({ ...block, id: saved.layout?.[i].id })) } })
    created++
  }
  console.log('Created %d pages and filled %d site settings.', created, Object.keys(data).length)
}
