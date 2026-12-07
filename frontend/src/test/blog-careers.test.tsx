import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Markdown } from '../components/blog/Markdown'
import { ROUTES } from '../lib/routes'
import { seed, seedFetch, state } from './seedApi'
import { jsonLdBlocks, renderApp } from './utils'

beforeEach(() => {
  state.jobsEmpty = false
  state.extraPosts = 0
  globalThis.fetch = vi.fn((u: string) => seedFetch(String(u))) as never
})

const published = () => seed.blog.posts.filter((p) => p.status === 'published')

describe('seed content', () => {
  test('five published posts, a hidden draft, two authors with bios, more than one category', () => {
    expect(published()).toHaveLength(5)
    expect(seed.blog.posts.some((p) => p.status === 'draft')).toBe(true)
    expect(seed.blog.authors).toHaveLength(2)
    expect(seed.blog.authors.every((a) => a.bio.length > 10)).toBe(true)
    expect(new Set(published().map((p) => p.category)).size).toBeGreaterThan(1)
  })
  test('posts are real articles with sections, not stubs', () => {
    for (const p of published()) {
      expect(p.body.split(/\s+/).length, p.slug).toBeGreaterThan(400)
      expect((p.body.match(/^## /gm) ?? []).length, p.slug).toBeGreaterThanOrEqual(4)
      expect(p.cover_alt.length, p.slug).toBeGreaterThan(10)
    }
  })
  test('the five requested topics are covered', () => {
    const slugs = published().map((p) => p.slug).join(' ')
    for (const t of ['same-day-vs-rush', 'last-mile', '3pl', 'white-glove', 'ecommerce-fulfillment']) expect(slugs).toContain(t)
  })
  test('three seeded jobs', () => expect(seed.jobs.filter((j) => j.is_open)).toHaveLength(3))
})

describe('/blog/ index', () => {
  test('lists the five published posts as cards, one h1, never the draft', async () => {
    renderApp(ROUTES.blog)
    const list = await screen.findByRole('heading', { level: 2, name: 'All articles' })
    await screen.findAllByRole('heading', { level: 3 })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const cards = within(list.closest('section')!).getAllByRole('heading', { level: 3 })
    expect(cards).toHaveLength(5)
    expect(screen.queryByText(/Peak Season Prep/)).toBeNull()
    expect(screen.getAllByRole('img', { name: /Abstract illustration/ })).toHaveLength(5)
  })

  test('category chips filter the list and mark the active one', async () => {
    const user = userEvent.setup()
    renderApp(ROUTES.blog)
    const nav = await screen.findByRole('navigation', { name: 'Filter by category' })
    expect(within(nav).getByRole('link', { name: 'All' })).toHaveAttribute('aria-current', 'true')
    const cat = published().find((p) => p.category === 'Fulfilment')!
    await user.click(within(nav).getByRole('link', { name: 'Fulfilment' }))
    expect(await screen.findByRole('heading', { level: 2, name: 'Fulfilment articles' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
      published().filter((p) => p.category === 'Fulfilment').map((p) => p.title),
    )
    expect(screen.getByRole('link', { name: 'Fulfilment' })).toHaveAttribute('aria-current', 'true')
    expect(cat).toBeTruthy()
  })

  test('an unknown category shows an empty state', async () => {
    renderApp(`${ROUTES.blog}?category=Nope`)
    expect(await screen.findByText('No articles in this category yet')).toBeInTheDocument()
  })

  test('no pagination for one page; with 13 posts it paginates 6 per page', async () => {
    const { unmount } = renderApp(ROUTES.blog)
    await screen.findByRole('heading', { level: 2, name: 'All articles' })
    await screen.findAllByRole('heading', { level: 3 })
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).toBeNull()
    unmount()

    state.extraPosts = 8
    const user = userEvent.setup()
    renderApp(ROUTES.blog)
    const pager = await screen.findByRole('navigation', { name: 'Pagination' })
    expect(within(pager).getAllByRole('link', { name: /^Page / })).toHaveLength(3)
    expect(within(screen.getByRole('main')).getAllByRole('heading', { level: 3 })).toHaveLength(6)
    await user.click(within(pager).getByRole('link', { name: 'Next' }))
    await waitFor(() => expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page'))
    await waitFor(() => expect(within(screen.getByRole('main')).getAllByRole('heading', { level: 3 })).toHaveLength(6))
    expect(screen.getByRole('link', { name: 'Previous' })).toBeInTheDocument()
  })
})

describe('/blog/:slug/', () => {
  const post = published()[0]

  test('renders h1, byline, rendered markdown, author box, related posts and CTA', async () => {
    renderApp(`/blog/${post.slug}/`)
    expect(await screen.findByRole('heading', { level: 1, name: post.title })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByTestId('byline')).toHaveTextContent(post.author)
    expect(screen.getByRole('heading', { level: 2, name: 'What same-day delivery means' })).toBeInTheDocument()
    expect(document.querySelector('article ul li')).not.toBeNull()
    expect(document.body.textContent).not.toContain('## ')
    expect(screen.getByRole('complementary', { name: 'About the author' })).toBeInTheDocument()
    const related = await screen.findByRole('heading', { level: 2, name: 'Related articles' })
    const titles = within(related.closest('section')!).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles.length).toBeGreaterThan(0)
    expect(titles).not.toContain(post.title)
    expect(screen.getAllByRole('link', { name: 'Get a Quote' }).length).toBeGreaterThan(0)
  })

  test('emits BlogPosting JSON-LD and a per-post title', async () => {
    renderApp(`/blog/${post.slug}/`)
    await screen.findByRole('heading', { level: 1, name: post.title })
    await waitFor(() => expect(jsonLdBlocks().some((b) => b['@type'] === 'BlogPosting')).toBe(true))
    const ld = jsonLdBlocks().find((b) => b['@type'] === 'BlogPosting') as any
    expect(ld).toMatchObject({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title,
      datePublished: post.published_at, author: { '@type': 'Person', name: post.author },
    })
    await waitFor(() => expect(document.title).toBe(`${post.title} | onpace`))
  })

  test('unknown slug shows the 404 page inside the layout', async () => {
    renderApp('/blog/does-not-exist/')
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  test('a draft post is not reachable', async () => {
    renderApp('/blog/peak-season-prep-draft/')
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('markdown sanitising', () => {
  test('raw HTML is shown as text, scripts never run, javascript: links are dropped', () => {
    const { container } = render(<Markdown>{'# Title\n\n<script>window.__pwned = 1</script>\n\n<img src=x onerror="window.__pwned=1">\n\n[bad](javascript:alert(1)) and [ok](https://example.com)'}</Markdown>)
    expect(container.querySelector('script')).toBeNull()
    expect(container.querySelector('img')).toBeNull()
    expect((window as unknown as { __pwned?: number }).__pwned).toBeUndefined()
    const bad = screen.getByText('bad')
    expect(bad.getAttribute('href') ?? '').not.toMatch(/javascript:/i)
    const ok = screen.getByRole('link', { name: 'ok' })
    expect(ok).toHaveAttribute('rel', 'noopener noreferrer')
    expect(container.querySelector('h1')).toBeNull() // body h1 is demoted to h2
    expect(container.querySelector('h2')).toHaveTextContent('Title')
  })
})

describe('/careers/', () => {
  test('shows mission, vision, values, benefits, why join, CTA and contacts', async () => {
    renderApp(ROUTES.careers)
    await screen.findByRole('heading', { level: 2, name: 'Mission and vision' })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 3, name: 'Our mission' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Our vision' })).toBeInTheDocument()
    const careers = seed.site.careers as { values: string[]; benefits: { title: string }[] }
    const values = screen.getByRole('list', { name: 'Company values' })
    expect(within(values).getAllByRole('listitem')).toHaveLength(careers.values.length)
    for (const b of careers.benefits) expect(screen.getByRole('heading', { level: 3, name: b.title })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'See current opportunities' })[0]).toHaveAttribute('href', ROUTES.opportunities)
    expect(screen.getByRole('link', { name: '289-555-0143' })).toHaveAttribute('href', 'tel:2895550143')
    expect(screen.getByRole('link', { name: '519-555-0144' })).toBeInTheDocument()
  })
})

describe('/current-opportunities/', () => {
  test('renders a labelled table with mailto apply links', async () => {
    renderApp(ROUTES.opportunities)
    const table = await screen.findByRole('table', { name: 'Open positions at onpace' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(3)
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Position', 'Location', 'Type', 'Apply'])
    const apply = within(rows[0]).getByRole('link', { name: /Apply/ })
    expect(apply.getAttribute('href')).toMatch(/^mailto:careers@onpace\.example\?subject=Application%3A%20/)
    expect(screen.queryByText('No openings right now')).toBeNull()
  })

  test('empty-state toggle shows "No openings right now" with a contact link', async () => {
    state.jobsEmpty = true
    renderApp(ROUTES.opportunities)
    expect(await screen.findByText('No openings right now')).toBeInTheDocument()
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', ROUTES.contact)
  })
})
