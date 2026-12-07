import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { pages } from '../src/lib/routes'

const API = process.env.API_PROXY_TARGET ?? 'http://localhost:8000'

async function blogPaths(): Promise<string[]> {
  const r = await fetch(`${API}/api/v1/blog?page_size=50`)
  return ((await r.json()).items as { slug: string }[]).map((p) => `/blog/${p.slug}/`)
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle')
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
}

test('crawl: no broken internal links, no console errors', async ({ page }) => {
  test.setTimeout(240_000)
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${page.url()} ${m.text()}`) })
  page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`))
  const queue = ['/', ...pages.map((p) => p.path), ...(await blogPaths())]
  const seen = new Set<string>()
  const broken: string[] = []
  while (queue.length) {
    const path = queue.shift()!
    if (seen.has(path)) continue
    seen.add(path)
    await page.goto(path)
    await settle(page)
    if ((await page.getByRole('heading', { level: 1 }).first().textContent()) === 'Page not found') { broken.push(path); continue }
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href') ?? ''))
    for (const h of hrefs) {
      if (!h.startsWith('/') || h.startsWith('//') || h.startsWith('/admin') || h.startsWith('/downloads/') || h.startsWith('/api/')) continue
      const clean = h.split('#')[0].split('?')[0]
      if (clean && !seen.has(clean)) queue.push(clean)
    }
  }
  console.log(`crawled ${seen.size} internal paths`)
  expect(broken, 'links resolving to 404 page').toEqual([])
  expect(errors).toEqual([])
})

test('crawl: file downloads resolve', async ({ page, request }) => {
  await page.goto('/')
  const hrefs = new Set<string>()
  for (const p of ['/', '/careers/', '/contact-us/', '/corporate-responsibility/', '/multi-year-accessibility-plan-policy/']) {
    await page.goto(p)
    await page.waitForLoadState('networkidle')
    for (const h of await page.$$eval('a[href^="/downloads/"]', (as) => as.map((a) => a.getAttribute('href')!))) hrefs.add(h)
  }
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200)
})

for (const theme of ['light', 'dark'] as const) {
  test(`axe: 0 axe violations on every route (${theme})`, async ({ page }) => {
    test.setTimeout(300_000)
    await page.addInitScript((t) => localStorage.setItem('onpace-theme', t), theme)
    const paths = [...pages.map((p) => p.path), ...(await blogPaths()), '/admin/login', '/style', '/this-page-does-not-exist/']
    const bad: string[] = []
    for (const path of paths) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      await page.waitForTimeout(150)
      expect(await page.evaluate(() => document.documentElement.getAttribute('data-theme'))).toBe(theme)
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
      for (const v of res.violations)
        bad.push(`${theme} ${path} ${v.id} (${v.impact}): ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`)
    }
    expect(bad).toEqual([])
  })
}

for (const theme of ['light', 'dark'] as const) {
  test(`axe: admin screens when signed in (${theme})`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.addInitScript((t) => localStorage.setItem('onpace-theme', t), theme)
    await page.goto('/admin/login')
    await page.getByLabel(/^Email/).fill(process.env.E2E_ADMIN_EMAIL ?? 'admin@onpace.example')
    await page.getByLabel(/^Password/).fill(process.env.E2E_ADMIN_PASSWORD ?? 'change-me')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
    const bad: string[] = []
    const headings = new Set<string>()
    for (const path of ['/admin', '/admin/submissions', '/admin/blog', '/admin/blog/new', '/admin/jobs', '/admin/jobs/new']) {
      await page.getByRole('navigation', { name: 'Admin' }).waitFor()
      await page.evaluate((p) => { history.pushState({}, '', p); dispatchEvent(new PopStateEvent('popstate')) }, path)
      await page.waitForLoadState('networkidle')
      await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
      headings.add((await page.getByRole('heading', { level: 1 }).first().textContent()) ?? '')
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
      for (const v of res.violations) bad.push(`${theme} ${path} ${v.id} (${v.impact}): ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`)
    }
    expect(headings.size, `screens reached: ${[...headings]}`).toBeGreaterThanOrEqual(5)
    expect(bad).toEqual([])
  })
}
