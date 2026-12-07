import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

/** Serves the real backend seed JSON through the same shapes the API returns, so page tests use real content. */
const dir = resolve(__dirname, '../../../backend/app/seed')
const load = <T,>(f: string) => JSON.parse(readFileSync(resolve(dir, f), 'utf8')) as T

type RawService = { slug: string; path: string; icon: string; nav_title: string; hero_title: string; hero_sub: string; summary: string; sections: unknown; meta_title: string; meta_desc: string; group: string; sort: number }
type RawFaq = { question: string; answer: string; scope: string; sort: number }

export const state = { jobsEmpty: false, extraPosts: 0 }

export const seed = {
  site: load<Record<string, unknown>>('site.json'),
  services: load<{ groups: { slug: string; title: string; sort: number }[]; services: RawService[] }>('services.json'),
  industries: load<{ slug: string; title: string; icon: string; blurb: string; bullets: unknown[] }[]>('industries.json'),
  faqs: load<RawFaq[]>('faqs.json').map((f, id) => ({ ...f, id: id + 1 })),
  policies: load<{ slug: string; title: string; meta: string; intro: string; note: string | null; sections: unknown[] }[]>('policies.json'),
  jobs: load<{ title: string; location: string; type: string; description: string; apply_email: string; is_open: boolean }[]>('jobs.json'),
  blog: load<{ posts: { slug: string; title: string; excerpt: string; category: string; author: string; published_at: string; cover_alt: string; status: string; body: string }[]; authors: { name: string; bio: string }[] }>('blog.json'),
}

const ok = (body: unknown) =>
  Promise.resolve({ ok: true, status: 200, statusText: '', json: () => Promise.resolve(body) } as Response)
const nf = () =>
  Promise.resolve({ ok: false, status: 404, statusText: '', json: () => Promise.resolve({ error: { code: 'not_found', message: 'not found', fields: {} } }) } as Response)

/** Published posts newest first, author expanded; `state.extraPosts` appends clones to test pagination. */
function published_posts() {
  const base = seed.blog.posts.filter((x) => x.status === 'published')
  const extra = Array.from({ length: state.extraPosts }, (_, i) => ({ ...base[i % base.length], slug: `extra-${i}`, title: `Extra ${i}`, published_at: '2026-01-01' }))
  return [...base, ...extra]
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .map((x) => ({ ...x, author: seed.blog.authors.find((a) => a.name === x.author) }))
}

const link = (s: RawService) => ({ slug: s.slug, path: s.path, icon: s.icon, nav_title: s.nav_title })
const sorted = <T extends { sort: number }>(a: T[]) => [...a].sort((x, y) => x.sort - y.sort)

export function seedFetch(url: string): Promise<Response> {
  const u = new URL(url, 'http://x')
  const p = u.pathname.replace('/api/v1', '')
  const { services, groups } = seed.services
  if (p === '/site') return ok(seed.site)
  if (p === '/service-groups')
    return ok(sorted(groups).map((g) => ({ slug: g.slug, title: g.title, services: sorted(services.filter((s) => s.group === g.slug)).map(link) })))
  if (p === '/services') {
    const g = u.searchParams.get('group')
    return ok(sorted(services.filter((s) => !g || s.group === g)).map((s) => ({ ...link(s), group: s.group, summary: s.summary })))
  }
  const m = p.match(/^\/services\/(.+)$/)
  if (m) {
    const s = services.find((x) => x.slug === m[1])
    if (!s) return nf()
    return ok({ ...link(s), group: s.group, summary: s.summary, hero_title: s.hero_title, hero_sub: s.hero_sub, meta_title: s.meta_title, meta_desc: s.meta_desc, sections: s.sections, faqs: sorted(seed.faqs.filter((f) => f.scope === s.slug)) })
  }
  const pm = p.match(/^\/policies\/(.+)$/)
  if (pm) {
    const x = seed.policies.find((q) => q.slug === pm[1])
    return x ? ok({ slug: x.slug, title: x.title, body: { meta: x.meta, intro: x.intro, note: x.note, sections: x.sections } }) : nf()
  }
  if (p === '/industries') return ok(seed.industries)
  if (p === '/faqs') {
    const scope = u.searchParams.get('scope')
    return ok(seed.faqs.filter((f) => !scope || f.scope === scope))
  }
  if (p === '/blog') {
    const size = Number(u.searchParams.get('page_size') ?? 9)
    const page = Number(u.searchParams.get('page') ?? 1)
    const cat = u.searchParams.get('category')
    const published = published_posts().filter((x) => !cat || x.category === cat)
    return ok({
      items: published.slice((page - 1) * size, page * size), page, page_size: size, total: published.length,
      categories: [...new Set(published_posts().map((x) => x.category))].sort(),
    })
  }
  const bm = p.match(/^\/blog\/(.+)$/)
  if (bm) {
    const post = seed.blog.posts.find((x) => x.slug === bm[1] && x.status === 'published')
    return post ? ok({ ...post, author: seed.blog.authors.find((a) => a.name === post.author) }) : nf()
  }
  if (p === '/jobs') {
    const items = state.jobsEmpty ? [] : seed.jobs.filter((j) => j.is_open).map((j, id) => ({ ...j, id: id + 1 }))
    return ok({ items, empty_state: items.length === 0 })
  }
  return Promise.reject(new Error('offline'))
}
