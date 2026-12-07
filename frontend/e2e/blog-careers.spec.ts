import { expect, test } from '@playwright/test'

/** Needs the API on :8000 seeded with the demo data. */
const widths = [360, 768, 1440]

test('blog + careers routes: no overflow, one h1, no console errors, light and dark', async ({ page }) => {
  test.setTimeout(120_000)
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${m.text()} @ ${m.location().url}`) })
  page.on('pageerror', (e) => errors.push(e.message))
  const routes = ['/blog/', '/blog/same-day-vs-rush-delivery/', '/careers/', '/current-opportunities/']
  for (const theme of ['light', 'dark']) {
    await page.addInitScript((t) => localStorage.setItem('onpace-theme', t), theme)
    for (const path of routes) {
      for (const w of widths) {
        await page.setViewportSize({ width: w, height: 900 })
        await page.goto(path)
        await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible()
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(over, `${path} @${w} ${theme} overflow`).toBeLessThanOrEqual(0)
      }
    }
  }
  expect(errors).toEqual([])
})

test('blog index: five posts, category filter, post page with JSON-LD', async ({ page }) => {
  await page.goto('/blog/')
  await expect(page.locator('main li h3')).toHaveCount(5)
  await page.getByRole('navigation', { name: 'Filter by category' }).getByRole('link', { name: 'Fulfilment' }).click()
  await expect(page).toHaveURL(/category=Fulfilment/)
  await expect(page.locator('main li h3')).toHaveCount(1)
  await page.getByRole('link', { name: 'All', exact: true }).click()
  await page.getByRole('link', { name: /Same-Day vs. Rush/ }).first().click()
  await expect(page).toHaveURL(/\/blog\/same-day-vs-rush-delivery\/$/)
  await expect(page.getByRole('heading', { level: 2, name: 'What rush delivery means' })).toBeVisible()
  const blocks = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => JSON.parse(e.textContent ?? '{}')))
  expect(blocks.map((b) => b['@type'] ?? 'graph').sort()).toEqual(['BlogPosting', 'graph'])
  await expect(page.getByRole('heading', { level: 2, name: 'Related articles' })).toBeVisible()
})

test('unknown blog slug is a 404 page; opportunities lists three jobs', async ({ page }) => {
  await page.goto('/blog/nope-nope/')
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
  await page.goto('/current-opportunities/')
  await expect(page.getByRole('table').getByRole('row')).toHaveCount(4)
})
