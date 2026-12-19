import { expect, test } from 'vitest'
import { pageData, presetPages, presetPath } from '../../src/config/preset-pages'
import { deltropySettings, missingSettings } from '../../src/config/deltropy-settings'

test('preset pages map reserved slugs to their original routes only', () => {
  expect(presetPath('deltropy-cli')).toBe('/developers/cli')
  expect(presetPath('deltropy-organization')).toBe('/organization')
  for (const key of Object.keys(presetPages)) {
    expect(presetPath('deltropy-' + key)).toBe(key === 'organization' ? '/organization' : '/developers/' + key)
  }
  for (const slug of ['deltropy-unknown', 'deltropy-', 'cli', 'deltropy-constructor', 'deltropy-toString', 'deltropy-__proto__']) {
    expect(presetPath(slug)).toBeUndefined()
  }
})

test('preset page data produces localized editable rich content blocks', () => {
  for (const key of Object.keys(presetPages)) {
    const en = pageData(key, 0)
    const zh = pageData(key, 1)
    expect(en.slug).toBe('deltropy-' + key)
    expect(en.layout).toHaveLength(presetPages[key].steps.length)
    expect(en.title).not.toBe(zh.title)
    expect(en.description).not.toBe(zh.description)
    for (const block of en.layout) expect(block.blockType).toBe('richContent')
  }
  const cli = pageData('cli', 0)
  const children = cli.layout[0].content.root.children
  expect(children[0]).toMatchObject({ type: 'heading', tag: 'h2' })
  expect(children[2]).toMatchObject({ type: 'paragraph', textFormat: 16 })
  expect(pageData('organization', 0).layout[0].content.root.children[0]).toMatchObject({ type: 'heading', tag: 'h3' })
  expect(pageData('feeds', 0).layout[2].content.root.children).toHaveLength(2)
})

test('Deltropy defaults fill only missing site settings and keep edited values', () => {
  const defaults = deltropySettings({})
  expect(defaults.organization).toBe('Deltropy')
  expect(defaults.tagline).toBe('Engineering for an evolving world.')
  expect(defaults.taglineZh).toBe('为不断演变的世界而构建。')
  expect(missingSettings(defaults)).toEqual({})

  const missing = missingSettings({ organization: 'Custom', tagline: 'Kept tagline', titleZh: '', links: [] })
  expect(missing.organization).toBeUndefined()
  expect(missing.tagline).toBeUndefined()
  expect(missing.links).toBeUndefined()
  expect(missing.titleZh).toBe('Custom')
  expect(missing.catalog).toBe('Products by Custom')
  expect(missing.taglineZh).toBeTruthy()
})
