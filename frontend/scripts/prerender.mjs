// Prerenders every public route into dist/<route>/index.html using headless Chromium, so crawlers get
// real HTML (title, meta, JSON-LD, content). Needs: `npm run build` done, the API running (for CMS content),
// and Playwright's chromium (`npx playwright install chromium`). Usage: npm run prerender
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer, request as httpRequest } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { chromium } from '@playwright/test'
import { allRenderPaths } from './seo.mjs'

const DIST = join(process.cwd(), 'dist')
const API = new URL(process.env.API_PROXY_TARGET ?? 'http://localhost:8000')
const SITE = (process.env.SITE_URL ?? 'http://localhost:5173').replace(/\/$/, '')
const PORT = Number(process.env.PRERENDER_PORT ?? 4789)
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.json': 'application/json' }

if (!existsSync(join(DIST, 'index.html'))) throw new Error('dist/ missing — run `npm run build` first')
// 200.html is the pristine SPA shell (also the host fallback for unknown routes); keep it across re-runs.
const shellFile = join(DIST, '200.html')
if (!existsSync(shellFile)) writeFileSync(shellFile, readFileSync(join(DIST, 'index.html')))
const shellHtml = readFileSync(shellFile)

const server = createServer((req, res) => {
  if (req.url.startsWith('/api/')) {
    const p = httpRequest({ host: API.hostname, port: API.port, path: req.url, method: req.method, headers: req.headers }, (r) => {
      res.writeHead(r.statusCode, r.headers)
      r.pipe(res)
    })
    p.on('error', () => { res.writeHead(502); res.end() })
    return req.pipe(p)
  }
  const path = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const file = join(DIST, path)
  if (path !== '/' && existsSync(file) && statSync(file).isFile() && !file.endsWith('index.html')) {
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    return createReadStream(file).pipe(res)
  }
  res.writeHead(200, { 'content-type': 'text/html' }) // SPA fallback: always the pristine shell
  res.end(shellHtml)
})
await new Promise((r) => server.listen(PORT, r))

const paths = await allRenderPaths()
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
let failed = 0
for (const path of paths) {
  const page = await ctx.newPage()
  try {
    await page.goto(`http://localhost:${PORT}${path}`, { waitUntil: 'networkidle' })
    await page.waitForSelector('main h1')
    await page.waitForFunction(() => document.title && document.title !== 'onpace' && document.querySelector('link[rel=canonical]'))
    const html = (await page.content()).replace('<title>onpace</title>', '').replaceAll(`http://localhost:${PORT}`, SITE) // bake the real origin into canonical/OG/JSON-LD
    const dir = join(DIST, path)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
    console.log(`prerender ✓ ${path}`)
  } catch (e) {
    failed++
    console.error(`prerender ✗ ${path}: ${e.message}`)
  }
  await page.close()
}
await browser.close()
server.close()
if (failed) process.exit(1)
console.log(`prerender: ${paths.length} routes written to dist/`)
