import { expect, test } from '@playwright/test'

test('organization panel opens the knowledge graph and selects a node', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('delta.language', 'en'))
  await page.goto('/')
  await expect(page.getByRole('combobox', { name: 'Language' })).toBeVisible()
  await page.locator('header nav').getByRole('button', { name: 'Organization', exact: true }).click()
  const link = page.locator('#nav-organization a[href="/organization/graph"]')
  await expect(link).toBeVisible()
  await link.click()
  await expect(page).toHaveURL(/\/organization\/graph$/)
  await expect(page.locator('.kg-stage canvas')).toBeVisible()
  await expect(page.locator('.kg-stats')).toContainText('posts')

  const search = page.locator('.kg-search input')
  await search.fill('Introducing')
  await search.press('Enter')
  const panel = page.locator('.kg-panel')
  await expect(panel).toBeVisible()
  await expect(panel.locator('.kg-panel-title')).toContainText('Introducing')
  await expect(page).toHaveURL(/focus=introducing-deltropy-and-deltaprism/)
  await expect(panel.getByRole('link', { name: /Read article/ })).toHaveAttribute('href', '/news/introducing-deltropy-and-deltaprism')

  await panel.getByRole('button', { name: 'Close details' }).click()
  await expect(panel).toHaveCount(0)
})
