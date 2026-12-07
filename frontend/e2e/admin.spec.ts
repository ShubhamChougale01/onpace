import { expect, test, type Page } from '@playwright/test'

/** Needs the API on :8000 with the seeded demo data and the admin credentials from .env (see .env.example). */
const ADMIN = { email: process.env.E2E_ADMIN_EMAIL ?? 'admin@onpace.example', password: process.env.E2E_ADMIN_PASSWORD ?? 'change-me' }

async function adminLogin(page: Page) {
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/login$/)
  await page.getByLabel(/^Email/).fill(ADMIN.email)
  await page.getByLabel(/^Password/).fill(ADMIN.password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
}

test('login → view a submitted quote → publish a post → see it live → delete it', async ({ page }) => {
  const stamp = Date.now()
  const person = `E2E Admin Flow ${stamp}`

  // 1. a visitor submits a quote
  await page.goto('/rush-delivery-service/')
  await page.getByLabel(/^Name/).fill(person)
  await page.getByLabel(/^Email/).fill('flow@example.com')
  await page.getByLabel(/^Moving from/).fill('Oakville')
  await page.getByLabel(/^Moving to/).fill('Ottawa')
  await page.getByRole('button', { name: 'Request Quote' }).click()
  await expect(page).toHaveURL(/\/thank-you\/$/)

  // 2. admin signs in and finds it
  await adminLogin(page)
  await page.getByRole('navigation', { name: 'Admin' }).getByRole('link', { name: 'Submissions' }).click()
  const row = page.getByRole('row').filter({ hasText: person })
  await expect(row).toContainText('Oakville → Ottawa')
  await row.getByRole('button', { name: /View quote/ }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('flow@example.com')
  await expect(dialog).toContainText('/rush-delivery-service/')
  await dialog.getByLabel('Status').selectOption('read')
  await expect(dialog.getByText('Status saved.')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(row).toContainText('Read')

  // 3. admin publishes a post
  const title = `E2E Published Post ${stamp}`
  const slug = `e2e-published-post-${stamp}`
  await page.getByRole('navigation', { name: 'Admin' }).getByRole('link', { name: 'Blog' }).click()
  await page.getByRole('link', { name: 'New post' }).click()
  await page.getByLabel(/^Title/).fill(title)
  await expect(page.getByLabel(/^Slug/)).toHaveValue(slug)
  await page.getByLabel(/^Category/).fill('Delivery')
  await page.getByLabel(/^Excerpt/).fill('Published from the admin UI by an end-to-end test.')
  await page.getByLabel(/^Body/).fill('## From the admin\n\nThis **post** was published end to end.')
  await page.getByLabel(/^Status/).selectOption('published')
  await page.getByRole('button', { name: 'Save and publish' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Edit post' })).toBeVisible()
  await expect(page.getByText('Post saved.')).toBeVisible()

  // 4. it is live on the public site
  await page.goto(`/blog/${slug}/`)
  await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'From the admin' })).toBeVisible()

  // 5. delete it (with confirmation) and it disappears from the public site
  await page.goto('/admin/blog')
  await page.getByRole('button', { name: new RegExp(`Delete ${title}`) }).click()
  await expect(page.getByRole('alertdialog')).toBeVisible()
  await page.getByRole('button', { name: 'Delete post' }).click()
  await expect(page.getByRole('rowheader', { name: title })).toHaveCount(0)
  await page.goto(`/blog/${slug}/`)
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
})

test('jobs: create a job, close it, and the public page follows', async ({ page }) => {
  const title = `E2E Role ${Date.now()}`
  await adminLogin(page)
  await page.goto('/admin/jobs/new')
  await page.getByLabel(/^Title/).fill(title)
  await page.getByLabel(/^Location/).fill('Oakville, ON')
  await page.getByLabel(/^Description/).fill('End-to-end role.')
  await page.getByRole('button', { name: 'Save job' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Edit job' })).toBeVisible()
  await page.goto('/current-opportunities/')
  await expect(page.getByRole('rowheader', { name: title })).toBeVisible()

  await page.goto('/admin/jobs')
  await page.getByRole('link', { name: new RegExp(`Edit ${title}`) }).click()
  await page.getByRole('checkbox', { name: 'Open for applications' }).uncheck()
  await page.getByRole('button', { name: 'Save job' }).click()
  await expect(page.getByText('Job saved.')).toBeVisible()
  await page.goto('/current-opportunities/')
  await expect(page.getByRole('rowheader', { name: title })).toHaveCount(0)

  await page.goto('/admin/jobs')
  await page.getByRole('button', { name: new RegExp(`Delete ${title}`) }).click()
  await page.getByRole('button', { name: 'Delete job' }).click()
  await expect(page.getByRole('rowheader', { name: title })).toHaveCount(0)
})

test('API permission matrix: anonymous 401, customer 403, admin 200', async ({ request }) => {
  const login = async (email: string, password: string) =>
    (await (await request.post('/api/v1/auth/login', { data: { email, password } })).json()).access_token as string
  const customer = await login('demo@onpace.example', 'demo-pass-123')
  const admin = await login(ADMIN.email, ADMIN.password)
  for (const path of ['/admin/summary', '/admin/submissions', '/admin/blog', '/admin/jobs', '/admin/authors']) {
    expect((await request.get(`/api/v1${path}`)).status(), `anon ${path}`).toBe(401)
    expect((await request.get(`/api/v1${path}`, { headers: { Authorization: `Bearer ${customer}` } })).status(), `customer ${path}`).toBe(403)
    expect((await request.get(`/api/v1${path}`, { headers: { Authorization: `Bearer ${admin}` } })).status(), `admin ${path}`).toBe(200)
  }
})

test('customer who opens /admin sees Access denied', async ({ page }) => {
  await page.goto('/customer-login/')
  await page.getByLabel(/^Email/).fill('demo@onpace.example')
  await page.getByLabel(/^Password/).fill('demo-pass-123')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'My Account' })).toBeVisible()
  await page.goto('/admin')
  await expect(page.getByRole('heading', { level: 1, name: 'Access denied' })).toBeVisible()
})

test('admin screens: noindex, one h1, no overflow, no console errors, light + dark', async ({ page }) => {
  test.setTimeout(120_000)
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${m.text()} @ ${m.location().url}`) })
  page.on('pageerror', (e) => errors.push(e.message))
  await adminLogin(page)
  for (const theme of ['light', 'dark']) {
    await page.evaluate((t) => { localStorage.setItem('onpace-theme', t); document.documentElement.setAttribute('data-theme', t) }, theme)
    for (const path of ['/admin', '/admin/submissions', '/admin/blog', '/admin/blog/new', '/admin/jobs', '/admin/jobs/new']) {
      for (const w of [360, 768, 1440]) {
        await page.setViewportSize({ width: w, height: 900 })
        await page.goto(path)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow')
        await page.waitForLoadState('networkidle')
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(over, `${path} @${w} ${theme} overflow`).toBeLessThanOrEqual(0)
      }
    }
  }
  expect(errors).toEqual([])
})
