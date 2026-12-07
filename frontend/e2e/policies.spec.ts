import { expect, test } from '@playwright/test'

/** Needs the API on :8000 seeded with the demo data. */
const routes = [
  '/faqs/', '/corporate-responsibility/', '/data-security/', '/multi-year-accessibility-plan-policy/',
  '/privacy-policy/', '/terms-condition/', '/cart/', '/checkout/', '/nope-not-a-page/',
]

test('policy, FAQ, shell and 404 routes: no overflow, one h1, no console errors, light + dark', async ({ page }) => {
  test.setTimeout(120_000)
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('404 (Not Found)')) errors.push(`${m.text()} @ ${m.location().url}`) })
  page.on('pageerror', (e) => errors.push(e.message))
  const titles = new Set<string>()
  for (const theme of ['light', 'dark']) {
    await page.addInitScript((t) => localStorage.setItem('onpace-theme', t), theme)
    for (const path of routes) {
      for (const w of [360, 768, 1440]) {
        await page.setViewportSize({ width: w, height: 900 })
        await page.goto(path)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        if (path === '/nope-not-a-page/') await expect(page.getByRole('list', { name: 'Helpful links' })).toBeVisible()
        else await expect(page.getByRole('main').getByRole('heading', { level: 2 }).first()).toBeVisible()
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(over, `${path} @${w} ${theme} overflow`).toBeLessThanOrEqual(0)
      }
      if (theme === 'light' && path !== '/nope-not-a-page/') {
        const t = await page.title()
        expect(titles.has(t), `duplicate title ${t}`).toBe(false)
        titles.add(t)
        await expect(page.locator('meta[name="description"]')).toHaveCount(1)
      }
    }
  }
  expect(errors).toEqual([])
})

test('placeholder PDFs are served as real PDFs', async ({ request }) => {
  for (const f of ['onpace-code-of-conduct.pdf', 'onpace-modern-slavery-report.pdf']) {
    const r = await request.get(`/downloads/${f}`)
    expect(r.status()).toBe(200)
    expect(r.headers()['content-type']).toContain('application/pdf')
    expect((await r.body()).subarray(0, 8).toString()).toBe('%PDF-1.4')
  }
})

test('TOC link scrolls the section into view', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/data-security/')
  await page.getByRole('navigation', { name: 'Table of contents' }).getByRole('link', { name: '15. Contact' }).click()
  await expect(page.getByRole('heading', { level: 2, name: '15. Contact' })).toBeInViewport()
  await expect(page).toHaveURL(/#contact$/)
})

test('print view hides site chrome, shows the document', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/privacy-policy/')
  await expect(page.getByRole('heading', { level: 2, name: '1. Scope' })).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByRole('banner')).toBeHidden()
  await expect(page.getByRole('contentinfo')).toBeHidden()
  await expect(page.getByRole('navigation', { name: 'Table of contents' })).toBeHidden()
  await expect(page.getByRole('button', { name: /Print this page/ })).toBeHidden()
  await expect(page.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: '1. Scope' })).toBeVisible()
})

test('FAQ accordion is operable by keyboard', async ({ page }) => {
  await page.goto('/faqs/')
  const first = page.getByRole('main').locator('button[aria-controls]').first()
  await first.focus()
  await page.keyboard.press('Enter')
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Space')
  await expect(first).toHaveAttribute('aria-expanded', 'false')
})
