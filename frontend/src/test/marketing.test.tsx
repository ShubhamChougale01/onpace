import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { knownIcons } from '../lib/icons'
import { landingPaths, pages, ROUTES, serviceSlugByPath } from '../lib/routes'
import { renderApp } from './utils'
import { seed, seedFetch } from './seedApi'

beforeEach(() => {
  globalThis.fetch = vi.fn((u: string) => seedFetch(String(u))) as never
})

const h1 = () => screen.getAllByRole('heading', { level: 1 })
const h2s = () => within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)

describe('content integrity', () => {
  test('every seed icon name resolves to a real icon', () => {
    const used = new Set<string>()
    const walk = (o: unknown) => {
      if (Array.isArray(o)) o.forEach(walk)
      else if (o && typeof o === 'object')
        for (const [k, v] of Object.entries(o)) { if (k === 'icon' && typeof v === 'string' && v) used.add(v); walk(v) }
    }
    walk(seed.site); walk(seed.services); walk(seed.industries)
    expect([...used].filter((n) => !knownIcons.includes(n))).toEqual([])
  })

  test('service titles and descriptions are unique across all 13 service pages', () => {
    const s = seed.services.services
    expect(s).toHaveLength(13)
    expect(new Set(s.map((x) => x.meta_title)).size).toBe(13)
    expect(new Set(s.map((x) => x.meta_desc)).size).toBe(13)
    expect(s.every((x) => x.meta_desc.length >= 50 && x.meta_desc.length <= 170)).toBe(true)
  })

  test('every service route maps to a seeded service, and every service has a route', () => {
    const bySlug = new Map(seed.services.services.map((s) => [s.slug, s.path]))
    for (const [path, slug] of Object.entries(serviceSlugByPath)) expect(bySlug.get(slug), path).toBe(path)
    expect(Object.keys(serviceSlugByPath)).toHaveLength(bySlug.size)
  })

  test('each service has at least two FAQs', () => {
    for (const s of seed.services.services) expect(seed.faqs.filter((f) => f.scope === s.slug).length, s.slug).toBeGreaterThanOrEqual(2)
  })
})

describe('service template', () => {
  test.each(Object.entries(serviceSlugByPath).filter(([p]) => !landingPaths.has(p)))('%s renders every section in order', async (path, slug) => {
    const svc = seed.services.services.find((s) => s.slug === slug)!
    renderApp(path)
    expect(await screen.findByRole('heading', { level: 1, name: svc.hero_title })).toBeInTheDocument()
    expect(h1()).toHaveLength(1)
    const sec = svc.sections as Record<string, { heading?: string; title?: string }>
    await screen.findByRole('heading', { level: 2, name: sec.types.heading })
    const order = [sec.types.heading, sec.explainer.title, sec.features.heading, sec.why_stats.heading, sec.steps.heading, sec.industries.heading, sec.benefits.heading, 'Frequently asked questions', 'Get a quote']
    expect(h2s()).toEqual(order)
    expect(screen.getByRole('button', { name: 'Request Quote' })).toBeInTheDocument()
    expect(document.title).toBe(`${svc.meta_title} | onpace`.replace(/ \| onpace \| onpace$/, ' | onpace'))
  })

  test('steps are an ordered list and FAQ opens', async () => {
    const user = userEvent.setup()
    renderApp('/same-day-delivery-services/')
    const steps = await screen.findByRole('heading', { level: 2, name: 'How it works' })
    const list = steps.closest('section')!.querySelector('ol')!
    expect(within(list).getAllByRole('listitem').length).toBeGreaterThanOrEqual(4)
    const q = screen.getAllByRole('button', { expanded: false }).find((b) => /\?$/.test(b.textContent ?? '' ) || b.getAttribute('aria-controls'))!
    await user.click(q)
    expect(q).toHaveAttribute('aria-expanded', 'true')
  })

  test('Get a Quote hero link targets the quote form on the same page', async () => {
    renderApp('/rush-delivery-service/')
    await screen.findByRole('heading', { level: 2, name: /Frequently/ })
    expect(screen.getAllByRole('link', { name: 'Get a Quote' })[0]).toHaveAttribute('href', '/rush-delivery-service/#quote')
    expect(document.getElementById('quote')).not.toBeNull()
  })

  test('breadcrumbs lead through Services and the hub', async () => {
    renderApp('/final-mile-delivery/')
    await screen.findByRole('heading', { level: 2, name: /Frequently/ })
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(nav).getByRole('link', { name: 'Services' })).toHaveAttribute('href', ROUTES.services)
    expect(within(nav).getByRole('link', { name: 'For Your Need' })).toHaveAttribute('href', ROUTES.need)
  })
})

describe('landing template', () => {
  test.each([...landingPaths])('%s renders partner types, process, areas and does/doesn’t', async (path) => {
    const slug = serviceSlugByPath[path]
    const svc = seed.services.services.find((s) => s.slug === slug)!
    renderApp(path)
    await screen.findByRole('heading', { level: 1, name: svc.hero_title })
    const sec = svc.sections as Record<string, { heading?: string; title?: string; items?: unknown[] }>
    await screen.findByRole('heading', { level: 2, name: sec.types.heading })
    expect(h2s().slice(0, 4)).toEqual([sec.types.heading, sec.explainer.title, sec.features.heading, sec.steps.heading])
    expect(h2s()).toContain(sec.industries.heading)
    const cov = svc.sections as unknown as { coverage: { does: string[]; doesNot: string[] } }
    expect(cov.coverage.does.length).toBeGreaterThan(0)
    for (const t of [...cov.coverage.does, ...cov.coverage.doesNot]) expect(screen.getByText(t, { exact: false }), t).toBeInTheDocument()
  })

  test('the six-step process is numbered', async () => {
    renderApp('/flower-delivery-toronto/')
    const h = await screen.findByRole('heading', { level: 2, name: 'How it works' })
    expect(within(h.closest('section')!.querySelector('ol')!).getAllByRole('listitem')).toHaveLength(6)
  })
})

describe('hubs and combined pages', () => {
  test('Home has all 12 sections in the specified order with 3 latest posts', async () => {
    renderApp('/')
    await screen.findByRole('heading', { level: 2, name: 'Last-mile and mid-mile solutions' })
    await screen.findAllByRole('heading', { level: 3, name: /./ })
    expect(h1()).toHaveLength(1)
    expect(h2s()).toEqual([
      'The onpace advantage', 'Proven solutions for every delivery', 'Trusted by growing Canadian brands', 'Backed by 20 years of delivery',
      'How it works', 'Explore our services', seed.site.awards && (seed.site.awards as { title: string }).title, 'Our journey',
      'Last-mile and mid-mile solutions', 'Latest from the blog', 'Get a quote',
    ])
    const latest = screen.getByRole('heading', { level: 2, name: 'Latest from the blog' }).closest('section')!
    expect(within(latest).getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(screen.getByRole('tablist', { name: 'Service categories' })).toBeInTheDocument()
  })

  test('Home labels illustrative figures', async () => {
    renderApp('/')
    expect(await screen.findAllByText(/illustrative/i)).not.toHaveLength(0)
  })

  test('About renders stats, offerings and coverage', async () => {
    renderApp(ROUTES.about)
    expect(await screen.findByRole('heading', { level: 2, name: 'What we do' })).toBeInTheDocument()
    expect(h1()).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: 'Where we deliver' })).toBeInTheDocument()
  })

  test('Services hub lists every group with service links', async () => {
    renderApp(ROUTES.services)
    await screen.findByRole('heading', { level: 2, name: 'Primary Services' })
    for (const s of seed.services.services) expect(screen.getAllByRole('link', { name: s.nav_title })[0]).toHaveAttribute('href', s.path)
  })

  test('Primary Services has 4 anchored sections plus FAQ', async () => {
    renderApp(ROUTES.primary)
    await screen.findByRole('heading', { level: 2, name: 'Frequently asked questions' })
    for (const slug of ['same-day', 'next-day', 'rush', 'dedicated']) expect(document.getElementById(slug), slug).not.toBeNull()
  })

  test('For Your Need has 7 anchored sections', async () => {
    renderApp(ROUTES.need)
    await screen.findByRole('heading', { level: 2, name: 'Sortation Services' })
    const ids = ['sortation', 'final-mile', 'home', 'ecommerce', 'mid-mile', 'white-glove', 'warehousing']
    for (const id of ids) expect(document.getElementById(id), id).not.toBeNull()
    expect(screen.getAllByRole('link', { name: /Learn more/ })).toHaveLength(7)
  })

  test('For Your Industry has the 8 menu deep-link anchors', async () => {
    renderApp(ROUTES.industry)
    await screen.findByRole('heading', { level: 2, name: 'Pharmaceutical' })
    const ids = ['ltl-ftl', 'pick-pack-ship', 'alcohol-delivery', 'pharmaceutical', 'manufacturers', 'retailers', 'ecommerce-retailers', 'third-party-logistics']
    for (const id of ids) expect(document.getElementById(id), id).not.toBeNull()
  })

  test('every nav-linked route is a real page with a single h1 once loaded', async () => {
    for (const p of pages.filter((x) => x.path in serviceSlugByPath || [ROUTES.home, ROUTES.about, ROUTES.services, ROUTES.primary, ROUTES.need, ROUTES.industry].includes(x.path as never))) {
      const { unmount } = renderApp(p.path)
      await screen.findByRole('heading', { level: 2, name: /Get a quote/i })
      expect(h1(), p.path).toHaveLength(1)
      unmount()
    }
  })
})
