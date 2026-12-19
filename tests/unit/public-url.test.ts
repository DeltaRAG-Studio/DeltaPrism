import { expect, test, vi } from 'vitest'
import { replaceDefaultOrigin, siteUrl, validPublicUrl } from '../../src/lib/preset'

test('configured public origin takes precedence over deployment URL', () => {
  vi.stubEnv('SITE_URL','https://env.example.com/')
  try {
    expect(siteUrl({ publicUrl: 'https://site.example.com/' })).toBe('https://site.example.com')
    expect(siteUrl({ publicUrl: '' })).toBe('https://env.example.com')
    expect(siteUrl({ publicUrl: 'https://site.example.com/news' })).toBe('https://env.example.com')
  } finally { vi.unstubAllEnvs() }
})

test('public URLs must be HTTP(S) origins without credentials, paths or query parameters', () => {
  for (const url of ['https://example.com', 'http://127.0.0.1:3000/']) expect(validPublicUrl(url)).toBe(true)
  for (const url of ['example.com','https:example.com','javascript:alert(1)','https://user:pass@example.com','https://example.com/news','https://example.com/?a=1','https://example.com/#news']) expect(validPublicUrl(url)).toBe(false)
})

test('seeded local origins inside content are replaced with the public origin', () => {
  const page = {
    title: 'Integrate the feeds',
    description: 'Examples use the public address.',
    layout: [{
      content: {
        root: {
          children: [
            { text: 'curl -fI http://localhost:3000/rss.xml\ncurl -fI http://127.0.0.1:3000/feed.json' },
            { text: 'Keep https://other.example.com/rss.xml and http://localhost:30001 untouched.' },
          ],
        },
      },
    }],
  }
  const replaced = replaceDefaultOrigin(page, 'https://deltarag.org')
  expect(replaced.layout[0].content.root.children[0].text).toBe(
    'curl -fI https://deltarag.org/rss.xml\ncurl -fI https://deltarag.org/feed.json',
  )
  expect(replaced.layout[0].content.root.children[1].text).toBe(
    'Keep https://other.example.com/rss.xml and http://localhost:30001 untouched.',
  )
  expect(page.layout[0].content.root.children[0].text).toContain('http://localhost:3000')
})
