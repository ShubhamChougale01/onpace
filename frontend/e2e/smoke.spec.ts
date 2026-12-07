import { expect, test } from '@playwright/test'
import { pages } from '../src/lib/routes'

test('every shell route renders with no console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error' && !/\/api\/|Failed to load resource/.test(m.text() + m.location().url)) errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  for (const p of pages) {
    await page.goto(p.path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page).toHaveTitle(/onpace/)
  }
  expect(errors).toEqual([])
})

test('mega-menu works by keyboard only', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const btn = page.getByRole('button', { name: 'Services' })
  await btn.focus()
  await page.keyboard.press('Enter')
  await expect(btn).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Escape')
  await expect(btn).toHaveAttribute('aria-expanded', 'false')
  await expect(btn).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('link', { name: 'Primary Services' })).toBeFocused()
})

test('industry deep link scrolls target route and keeps hash', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Services' }).click()
  await page.getByRole('link', { name: 'Pharmaceutical' }).click()
  await expect(page).toHaveURL(/\/for-your-industry\/#pharmaceutical$/)
})

test('theme persists across reload without flash', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /switch to dark/i }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('mobile drawer opens and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Main menu' })).toBeVisible()
  await page.getByRole('dialog').getByRole('link', { name: 'Careers' }).click()
  await expect(page).toHaveURL(/\/careers\/$/)
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('/trank-you/ redirects', async ({ page }) => {
  await page.goto('/trank-you/')
  await expect(page).toHaveURL(/\/thank-you\/$/)
})
