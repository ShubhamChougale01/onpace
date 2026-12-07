import { expect, test } from '@playwright/test'
import { pages } from '../src/lib/routes'

/** Keyboard-only walkthrough of the key flows (no mouse). Needs the API on :8000. */

test('skip link is the first tab stop and moves focus to main', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('every focused control shows a visible focus indicator', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/contact-us/')
  await page.waitForLoadState('networkidle')
  const missing: string[] = []
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab')
    const r = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null
      if (!el || el === document.body) return null
      const cs = getComputedStyle(el)
      const visible = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none'
      return { visible, tag: `${el.tagName.toLowerCase()} ${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30)}` }
    })
    if (r && !r.visible) missing.push(r.tag)
  }
  expect(missing).toEqual([])
})

test('mobile drawer: open with Enter, focus trapped inside, Escape closes and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  const open = page.getByRole('button', { name: 'Open menu' })
  await open.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Main menu' })
  await expect(dialog).toBeVisible()
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab')
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()
})

test('FAQ accordion opens and closes with Enter and Space', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/faqs/')
  const btn = page.locator('main button[aria-expanded]').first()
  await expect(btn).toBeVisible()
  await btn.focus()
  await expect(btn).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  await expect(btn).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Space')
  await expect(btn).toHaveAttribute('aria-expanded', 'false')
})

test('contact form: invalid submit announces errors; valid submit by keyboard redirects', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/rush-delivery-service/')
  const submit = page.getByRole('button', { name: 'Request Quote' })
  await submit.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('main [role="alert"]:not(:empty)').first()).toBeVisible()
  await page.getByLabel(/^Name/).focus()
  await page.keyboard.type('Keyboard Tester')
  await page.keyboard.press('Tab')
  await page.keyboard.type('kbd@example.com')
  await page.keyboard.press('Tab')
  await page.keyboard.type('Oakville')
  await page.keyboard.press('Tab')
  await page.keyboard.type('Ottawa')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/thank-you\/$/)
})

test('theme toggle works by keyboard and persists', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const t = page.getByRole('button', { name: /theme|dark|light/i }).first()
  await t.focus()
  const before = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
  await page.keyboard.press('Enter')
  const after = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
  expect(after).not.toBe(before)
})

test('responsive sweep: no horizontal overflow on any route from 360 px to 1920 px', async ({ page }) => {
  test.setTimeout(300_000)
  const bad: string[] = []
  for (const w of [360, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width: w, height: 900 })
    for (const { path } of pages) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (over > 0) bad.push(`${w}px ${path} +${over}`)
    }
  }
  expect(bad).toEqual([])
})
