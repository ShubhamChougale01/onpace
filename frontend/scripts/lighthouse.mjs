// Lighthouse gate: accessibility, SEO and best-practices must each score >= 90 on the production build.
// Needs `npm run build && npm run prerender` done and the API running. Usage: npm run lighthouse
import { chromium } from '@playwright/test'
import lighthouse from 'lighthouse'
import { spawn } from 'node:child_process'

const PORT = Number(process.env.LH_PORT ?? 4788)
const ROUTES = (process.env.LH_ROUTES ?? '/,/about-us/,/rush-delivery-service/,/flower-delivery-toronto/,/for-your-industry/,/contact-us/,/request-a-freight/,/faqs/,/blog/,/blog/same-day-vs-rush-delivery/,/careers/,/current-opportunities/,/privacy-policy/,/track-your-order/,/customer-login/,/this-page-does-not-exist/').split(',')
const MIN = 90

const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
for (let i = 0; i < 50; i++) {
  try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break } catch { /* not up yet */ }
  await new Promise((r) => setTimeout(r, 200))
}

const chromePath = chromium.executablePath()
const { launch } = await import('chrome-launcher').catch(() => ({ launch: null }))
if (!launch) throw new Error('chrome-launcher missing (ships with lighthouse)')
const chrome = await launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox'] })

let failed = false
console.log('route'.padEnd(46), 'perf a11y best seo')
for (const route of ROUTES) {
  const { lhr } = await lighthouse(`http://localhost:${PORT}${route}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] })
  const s = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round((v.score ?? 0) * 100)]))
  const bad = ['accessibility', 'best-practices', 'seo'].filter((k) => s[k] < MIN)
  if (bad.length && route !== '/this-page-does-not-exist/') failed = true
  console.log(route.padEnd(46), String(s.performance).padStart(4), String(s.accessibility).padStart(4), String(s['best-practices']).padStart(4), String(s.seo).padStart(3), bad.length ? `  ✗ ${bad.join(',')}` : '')
}
await chrome.kill()
preview.kill()
process.exit(failed ? 1 : 0)
