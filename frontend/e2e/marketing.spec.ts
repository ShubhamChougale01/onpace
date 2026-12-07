import { expect, test } from '@playwright/test'

/** Needs the API on :8000 (vite proxies /api). Covers the Module 07 responsive + dark-mode pass. */
const routes = [
  '/', '/about-us/', '/services/', '/primary-services/', '/for-your-need/', '/for-your-industry/',
  '/same-day-delivery-services/', '/next-day-delivery-services/', '/rush-delivery-service/', '/dedicated-courier-service/',
  '/package-sortation-systems/', '/final-mile-delivery/', '/home-delivery-solutions/', '/ecommerce-delivery-solutions/',
  '/mid-mile-delivery-services/', '/white-glove-delivery-services/', '/warehousing-distribution-services/',
  '/flower-delivery-toronto/', '/christmas-tree-delivery-toronto/',
]
const widths = [360, 768, 1024, 1440]

for (const theme of ['light', 'dark'] as const) {
  test(`marketing routes: ${theme} — no overflow, one h1, no errors at 360/768/1024/1440`, async ({ page }) => {
    test.setTimeout(180_000)
    const errors: string[] = []
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`${m.text()} @ ${m.location().url}`) })
    page.on('pageerror', (e) => errors.push(e.message))
    await page.addInitScript((t) => localStorage.setItem('onpace-theme', t), theme)
    const titles = new Map<string, string>()
    for (const path of routes) {
      for (const w of widths) {
        await page.setViewportSize({ width: w, height: 900 })
        await page.goto(path)
        await expect(page.getByRole('heading', { level: 2 }).nth(2)).toBeVisible()
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(over, `${path} @${w} horizontal overflow`).toBeLessThanOrEqual(0)
        if (w === 1440) {
          const t = await page.title()
          expect(titles.get(t), `duplicate title ${t}`).toBeUndefined()
          titles.set(t, path)
          const d = await page.locator('meta[name="description"]').getAttribute('content')
          expect(d?.length ?? 0).toBeGreaterThan(30)
        }
      }
    }
    expect(errors).toEqual([])
  })
}

test('industry deep link lands on its section once data loads', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/for-your-industry/#pharmaceutical')
  const h = page.getByRole('heading', { level: 2, name: 'Pharmaceutical' })
  await expect(h).toBeInViewport()
})

test('quote form on a service page submits and redirects', async ({ page }) => {
  await page.goto('/rush-delivery-service/')
  await page.getByLabel(/^Name/).fill('E2E Tester')
  await page.getByLabel(/^Email/).fill('e2e@example.com')
  await page.getByLabel(/^Moving from/).fill('Oakville')
  await page.getByLabel(/^Moving to/).fill('Ottawa')
  await page.getByRole('button', { name: 'Request Quote' }).click()
  await expect(page).toHaveURL(/\/thank-you\/$/)
})

test('scroll-reveal cards and count-up stats finish revealing once scrolled into view', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 2, name: 'Latest from the blog' })).toBeAttached()
  for (let y = 0; y < 9000; y += 400) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(60)
  }
  await page.waitForTimeout(1500)
  await expect(page.locator('main .opacity-0')).toHaveCount(0)
  await expect(page.getByLabel('100M+', { exact: true })).toHaveText('100M+')
  await expect(page.getByLabel('99.8%', { exact: true })).toHaveText('99.8%')
})
