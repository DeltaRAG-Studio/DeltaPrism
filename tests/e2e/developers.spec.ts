import { test, expect } from '@playwright/test'

test('header dismissal animates before the panel unmounts', async ({page}) => {
  await page.goto('/')
  const panel = page.locator('.dp-panel')
  await page.getByRole('button',{name: 'Developers'}).hover()
  await expect(panel).toBeVisible()
  await panel.evaluate(element => {
    const sample = () => {
      const alpha = Number(getComputedStyle(element.firstElementChild!).opacity)
      if (getComputedStyle(element).opacity !== '1') throw Error('Panel background must stay opaque')
      if (alpha > 0 && alpha < 1) document.body.dataset.fading = 'true'
      else if (element.isConnected) requestAnimationFrame(sample)
    }
    requestAnimationFrame(sample)
  })
  await page.mouse.move(20,800)
  await expect(panel).toHaveCount(0)
  await expect(page.locator('body')).toHaveAttribute('data-fading','true')
})

test('developer guides link to dedicated, readable pages', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button',{name:'Developers'}).hover()
  const panel = page.locator('.dp-panel')
  await expect(panel).not.toContainText('pip install')
  const links = await panel.locator('a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))
  expect(links).toEqual(['/developers/studio','/developers/cli','/developers/seed','/developers/prism','/developers/feeds','/changelog'])
  await page.setViewportSize({width:375,height:812})
  for (const href of links.slice(0,5)) {
    await page.goto(href!)
    await expect(page.locator('article h2')).toHaveCount(3)
    await expect(page.locator('main [aria-current=page]')).toHaveAttribute('href', href!)
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(375)
  }
})

test('preset pages keep their original routes and redirect legacy /p paths', async ({ page, request }) => {
  await page.goto('/organization')
  await expect(page.locator('.org-columns article')).toHaveCount(3)
  await expect(page.locator('.org-columns h3').first()).toHaveText('Observe the world')
  const legacy = await request.get('/p/deltropy-cli?lang=zh-CN', { maxRedirects: 0 })
  expect(legacy.status()).toBe(308)
  const target = new URL(legacy.headers().location, legacy.url())
  expect(target.pathname + target.search).toBe('/developers/cli?lang=zh-CN')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/developers/cli')
  expect(sitemap).not.toContain('/p/deltropy-')
})

test('published article body is readable and anonymous settings writes are denied', async ({page,request}) => {
  await page.goto('/news/introducing-deltropy-and-deltaprism')
  await expect(page.locator('.dp-paper p').first()).toBeVisible()
  const response = await request.post('/api/globals/site-settings',{data:{}})
  expect([401,403]).toContain(response.status())
})
