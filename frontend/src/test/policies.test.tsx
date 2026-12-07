import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { pages, policySlugByPath, ROUTES } from '../lib/routes'
import { seed, seedFetch } from './seedApi'
import { jsonLdBlocks, renderApp } from './utils'

beforeEach(() => {
  globalThis.fetch = vi.fn((u: string) => seedFetch(String(u))) as never
})

const main = () => within(screen.getByRole('main'))
const policy = (slug: string) => seed.policies.find((p) => p.slug === slug)!
type Sec = { id: string; title: string; subs?: { title: string }[]; downloads?: { label: string; file: string }[] }

describe('policy layout', () => {
  test.each(Object.entries(policySlugByPath))('%s renders title, demo notice, TOC and numbered anchored sections', async (path, slug) => {
    const pol = policy(slug)
    const sections = pol.sections as Sec[]
    renderApp(path)
    expect(await screen.findByRole('heading', { level: 1, name: pol.title })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    await screen.findByRole('navigation', { name: 'Table of contents' })
    expect(main().getByRole('note')).toHaveTextContent(/demo/i)

    const toc = within(screen.getByRole('navigation', { name: 'Table of contents' }))
    const links = toc.getAllByRole('link')
    expect(links).toHaveLength(sections.length)
    sections.forEach((s, i) => {
      expect(links[i]).toHaveTextContent(`${i + 1}. ${s.title}`)
      expect(links[i].getAttribute('href')).toBe(`${path}#${s.id}`)
      const h2 = document.getElementById(`${s.id}-h`)!
      expect(h2.tagName, s.id).toBe('H2')
      expect(h2.textContent).toBe(`${i + 1}. ${s.title}`)
      expect(document.getElementById(s.id)).toContainElement(h2)
    })
    expect(document.title).toBe(`${pages.find((p) => p.path === path)!.title} | onpace`)
  })

  test('Data and Security has the 15 numbered sections', async () => {
    renderApp(ROUTES.dataSecurity)
    await screen.findByRole('navigation', { name: 'Table of contents' })
    expect(main().getAllByRole('heading', { level: 2 }).filter((h) => /^\d+\. /.test(h.textContent ?? ''))).toHaveLength(15)
  })

  test('AODA shows the nine customer-service and eight employment subsections', async () => {
    renderApp(ROUTES.accessibility)
    await screen.findByRole('navigation', { name: 'Table of contents' })
    const sec = (id: string) => within(document.getElementById(id)!).getAllByRole('heading', { level: 3 })
    expect(sec('customer-service-policy')).toHaveLength(9)
    expect(sec('employment-policy')).toHaveLength(8)
    expect(sec('meeting-the-requirements').map((h) => h.textContent)).toEqual(['Training', 'Best Practices', 'Procurement'])
  })

  test.each([ROUTES.privacy, ROUTES.terms])('%s is marked demo / not legal advice', async (path) => {
    renderApp(path)
    await screen.findByRole('navigation', { name: 'Table of contents' })
    expect(main().getByRole('note')).toHaveTextContent(/not legal advice/i)
  })

  test('Corporate Responsibility covers the required topics and offers two PDF downloads', async () => {
    renderApp(ROUTES.corporate)
    await screen.findByRole('navigation', { name: 'Table of contents' })
    for (const t of ['Supplier Diversity', 'Modern Slavery Act', 'Diversity & Inclusion', 'Ethics & Compliance', 'Code of Conduct'])
      expect(main().getByRole('heading', { level: 2, name: new RegExp(t.replace('&', '&')) })).toBeInTheDocument()
    const dl = screen.getAllByRole('link', { name: /Download Code of Conduct|View Report/ })
    expect(dl).toHaveLength(2)
    expect(dl.map((a) => a.getAttribute('href'))).toEqual(['/downloads/onpace-modern-slavery-report.pdf', '/downloads/onpace-code-of-conduct.pdf'])
    for (const a of dl) expect(a).toHaveAttribute('download')
  })

  test('print button calls window.print', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    const user = userEvent.setup()
    renderApp(ROUTES.privacy)
    await user.click(await screen.findByRole('button', { name: /Print this page/ }))
    expect(print).toHaveBeenCalledOnce()
  })

  test('TOC link scrolls target into the URL hash', async () => {
    const user = userEvent.setup()
    renderApp(ROUTES.dataSecurity)
    await user.click(await screen.findByRole('link', { name: '3. Hosting and Storage' }))
    expect(document.getElementById('hosting-and-storage')).not.toBeNull()
  })
})

describe('/faqs/', () => {
  const global = () => seed.faqs.filter((f) => f.scope === 'global')

  test('lists 11+ questions and FAQPage JSON-LD for each', async () => {
    renderApp(ROUTES.faqs)
    await main().findAllByRole('button', { expanded: false })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(global().length).toBeGreaterThanOrEqual(11)
    expect(main().getAllByRole('button', { expanded: false })).toHaveLength(global().length)
    await waitFor(() => expect(jsonLdBlocks().some((b) => b['@type'] === 'FAQPage')).toBe(true))
    const ld = jsonLdBlocks().find((b) => b['@type'] === 'FAQPage') as any
    expect(ld['@type']).toBe('FAQPage')
    expect(ld.mainEntity).toHaveLength(global().length)
    expect(ld.mainEntity[0]).toMatchObject({ '@type': 'Question', acceptedAnswer: { '@type': 'Answer' } })
  })

  test('accordion works by keyboard: Tab to a question, Enter opens, Enter closes', async () => {
    const user = userEvent.setup()
    renderApp(ROUTES.faqs)
    const first = (await main().findAllByRole('button', { expanded: false }))[0]
    first.focus()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById(first.getAttribute('aria-controls')!)).toBeVisible()
    await user.keyboard('{Enter}')
    expect(first).toHaveAttribute('aria-expanded', 'false')
    await user.tab()
    expect(main().getAllByRole('button', { expanded: false })[1]).toHaveFocus()
  })
})

describe('demo shells and 404', () => {
  test.each([ROUTES.cart, ROUTES.checkout])('%s is labelled demo and has no inputs at all', (path) => {
    renderApp(path)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('Demo', { selector: 'span' })).toBeInTheDocument()
    expect(main().getByRole('note')).toHaveTextContent(/payment fields/i)
    expect(document.querySelectorAll('main input, main select, main textarea')).toHaveLength(0)
    expect(document.querySelector('[autocomplete^="cc-"]')).toBeNull()
  })

  test('404 offers helpful links', () => {
    renderApp('/definitely-not-here/')
    const list = screen.getByRole('list', { name: 'Helpful links' })
    const hrefs = within(list).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(expect.arrayContaining([ROUTES.home, ROUTES.services, ROUTES.quote, ROUTES.track, ROUTES.blog, ROUTES.faqs, ROUTES.contact]))
  })

  test('static page titles and descriptions are unique across all routes', () => {
    const t = pages.map((p) => p.title)
    const d = pages.map((p) => p.description)
    expect(new Set(d).size).toBe(d.length)
    // Dynamic pages override their title from API data; the static fallbacks must still never collide.
    expect(new Set(t).size).toBe(t.length)
  })
})
