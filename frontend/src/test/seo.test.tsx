import { screen, waitFor } from '@testing-library/react'
import { pages } from '../lib/routes'
import { jsonLdBlocks, renderApp } from './utils'

describe('SEO', () => {
  it('every static page has a unique title and description', () => {
    const titles = pages.map((p) => p.title)
    const descs = pages.map((p) => p.description)
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descs).size).toBe(descs.length)
    for (const p of pages) expect(p.description.length).toBeGreaterThan(20)
  })

  it('emits Organization + LocalBusiness JSON-LD, canonical and Open Graph on a page', async () => {
    renderApp('/about-us/')
    await screen.findByRole('heading', { level: 1 })
    await waitFor(() => expect(jsonLdBlocks().some((b) => Array.isArray(b['@graph']))).toBe(true))
    const graph = (jsonLdBlocks().find((b) => Array.isArray(b['@graph']))!['@graph'] as Record<string, any>[])
    expect(graph.map((g) => g['@type'])).toEqual(['Organization', 'LocalBusiness'])
    expect(graph[1].address).toMatchObject({ '@type': 'PostalAddress', addressCountry: 'CA', addressRegion: 'ON' })
    expect(graph[1].telephone).toMatch(/\d/)
    await waitFor(() => expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(/\/about-us\/$/))
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toMatch(/About Us/)
    expect(document.querySelector('meta[property="og:description"]')).not.toBeNull()
  })
})
