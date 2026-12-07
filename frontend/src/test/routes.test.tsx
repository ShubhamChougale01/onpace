import { screen } from '@testing-library/react'
import { pages, ROUTES } from '../lib/routes'
import { renderApp } from './utils'

test('/trank-you/ redirects to /thank-you/', () => {
  renderApp('/trank-you/')
  expect(screen.getByRole('heading', { level: 1, name: 'Thank You' })).toBeInTheDocument()
})

test('unknown route renders 404 inside the layout', () => {
  renderApp('/nope/')
  expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  expect(screen.getByRole('banner')).toBeInTheDocument()
})

test('every page renders with skip link, landmarks and one h1', () => {
  expect(pages.length).toBe(36)
  for (const p of pages) {
    const { unmount } = renderApp(p.path)
    expect(screen.getByRole('link', { name: /skip to main/i })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    unmount()
  }
})

test('blog article route renders', () => {
  renderApp('/blog/some-post/')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('some post')
})

test('footer links every policy page and header has Track Your Order + Customer Login', () => {
  renderApp()
  for (const to of [ROUTES.privacy, ROUTES.terms, ROUTES.dataSecurity, ROUTES.accessibility, ROUTES.corporate, ROUTES.faqs, ROUTES.blog]) {
    expect(document.querySelector(`footer a[href="${to}"]`), to).not.toBeNull()
  }
  expect(screen.getByRole('link', { name: 'Track Your Order' })).toHaveAttribute('href', ROUTES.track)
  expect(screen.getAllByRole('link', { name: 'Customer Login' })[0]).toHaveAttribute('href', ROUTES.login)
})

test('every nav link target is a defined route', () => {
  const known = new Set(pages.map((p) => p.path))
  renderApp()
  const hrefs = Array.from(document.querySelectorAll('header a[href^="/"], footer a[href^="/"]'))
    .map((a) => a.getAttribute('href')!.split('#')[0])
  for (const h of hrefs) expect(known.has(h), h).toBe(true)
})
