import { expect, test } from 'vitest'
import { existsSync } from 'node:fs'
import { presets, selectBrand } from '../../src/config/brand'
import { EDITORIAL_POSTS } from '../../src/lib/content/preset-posts'
import { seedBody } from '../../src/lib/content/seed-body'

test('brand defaults and unknown keys', () => {
  expect(selectBrand().name).toBe('Deltropy')
  expect(() => selectBrand('constructor')).toThrow()
})

test.each(Object.keys(presets))('complete brand assets for %s', key => {
  const b = selectBrand(key)
  for (const file of [b.logo, b.darkLogo, b.icon, b.darkIcon, b.touch]) {
    expect(existsSync('public' + file)).toBe(true)
  }
  expect(b.light.accent).not.toEqual(b.dark.accent)
})

test.each(EDITORIAL_POSTS)('localized headings and paragraphs of $slug', post => {
  for (const lang of ['en', 'zh'] as const) {
    const { children } = seedBody(post, lang).root
    expect(children.map(node => node.children[0].text)).toEqual(
      post.sections.flatMap(section => [section.heading[lang], ...section.paragraphs[lang]]),
    )
    expect(children[0].type).toBe('heading')
  }
})
