import { expect, test } from '@playwright/test'

test('announcements can be dismissed and the choice survives a reload', async ({ page }) => {
  const notices = [
    { id: 901, titles: { en: 'First notice', 'zh-CN': '第一条通知' }, href: '/news' },
    { id: 902, titles: { en: 'Second notice', 'zh-CN': '第二条通知' }, href: '/product/deltaprism' },
  ]
  await page.route('**/api/home-notices', route => route.fulfill({ json: notices }))
  const refresh = async () => {
    for (let attempt = 0; attempt < 20; attempt++) {
      try {
        await Promise.all([
          page.waitForResponse(resp => resp.url().includes('/api/home-notices') && resp.status() === 200, { timeout: 500 }),
          page.evaluate(() => window.dispatchEvent(new Event('focus'))),
        ])
        return
      } catch {
        // Retry until the client component has hydrated and attached its listeners.
      }
    }
    throw new Error('announcement refresh did not run')
  }
  await page.goto('/')
  await refresh()
  const banner = page.locator('.home-notice')
  await expect(banner).toBeVisible()
  await expect(banner).toContainText('First notice')
  await expect(banner.getByRole('button', {name: 'View announcements'})).toContainText('2')

  await banner.getByRole('button', {name: 'View announcements'}).click()
  const second = banner.locator('li').filter({hasText: 'Second notice'})
  await second.getByRole('button', {name: 'Dismiss this announcement'}).click()
  await expect(banner).toContainText('First notice')
  expect(await page.evaluate(() => localStorage.getItem('delta.dismissed-announcements'))).toBe('[902]')

  await banner.getByRole('button', {name: 'Dismiss announcement'}).click()
  await expect(banner).toHaveCount(0)
  expect(JSON.parse((await page.evaluate(() => localStorage.getItem('delta.dismissed-announcements'))) ?? '[]')).toEqual([902, 901])

  await page.reload()
  await refresh()
  await expect(page.locator('.home-notice')).toHaveCount(0)
})
