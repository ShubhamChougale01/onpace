// Generates sitemap.xml + robots.txt (and the route list used by the prerenderer) from lib/routes.ts.
// Blog post URLs come from the API when it is reachable. Usage: node scripts/seo.mjs <outDir>
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages, ROUTES } from '../src/lib/routes.ts'

const SITE = (process.env.SITE_URL ?? 'http://localhost:5173').replace(/\/$/, '')
const API = process.env.API_PROXY_TARGET ?? 'http://localhost:8000'
const NOINDEX = new Set([ROUTES.thankYou, ROUTES.cart, ROUTES.checkout, ROUTES.account, ROUTES.login])

export async function blogPaths() {
  try {
    const paths = []
    for (let page = 1; ; page++) {
      const r = await fetch(`${API}/api/v1/blog?page=${page}&page_size=50`)
      if (!r.ok) return paths
      const body = await r.json()
      paths.push(...body.items.map((p) => `/blog/${p.slug}/`))
      if (page * body.page_size >= body.total) return paths
    }
  } catch {
    console.warn(`seo: API not reachable at ${API}; blog posts omitted`)
    return []
  }
}

export async function publicPaths() {
  const base = pages.map((p) => p.path).filter((p) => !NOINDEX.has(p))
  return [...new Set([...base, ...(await blogPaths())])]
}

/** Login-gated pages are not prerendered (they would capture the login redirect); the SPA shell serves them. */
export async function allRenderPaths() {
  return [...new Set([...pages.map((p) => p.path).filter((p) => p !== ROUTES.account), ...(await blogPaths())])]
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] ?? 'dist'
  mkdirSync(out, { recursive: true })
  const urls = await publicPaths()
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
  writeFileSync(join(out, 'sitemap.xml'), xml)
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nDisallow: /admin\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
  console.log(`seo: wrote sitemap.xml (${urls.length} urls) and robots.txt to ${out}`)
}
