import { expect, test } from '@playwright/test'

const routes = [
  ['/index.html', '/'],
  ['/changelog.html', '/changelog'],
  ['/experiments/index.html', '/experiments'],
  ...['stage0', ...Array.from({ length: 10 }, (_, i) => 'exp' + (i + 1))]
    .map(slug => [`/experiments/${slug}.html`, `/experiments/${slug}`]),
]

test('all archived HTML links resolve in one hop with the original query', async ({ request }) => {
  for (const [source, target] of routes) {
    const response = await request.get(source + '?lang=zh-CN', { maxRedirects: 0 })
    expect(response.status(), source).toBe(308)
    const url = new URL(response.headers().location, response.url())
    expect(url.pathname + url.search).toBe(target + '?lang=zh-CN')
    const page = await request.get(url.href, { maxRedirects: 0 })
    expect(page.status(), target).toBe(200)
  }
})
