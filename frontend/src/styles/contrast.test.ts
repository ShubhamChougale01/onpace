import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const css = readFileSync(resolve(import.meta.dirname, 'tokens.css'), 'utf8')

function block(selector: string): Record<string, string> {
  const m = css.match(new RegExp(`${selector.replace(/[[\]'.]/g, '\\$&')}\\s*\\{([^}]*)\\}`))
  const out: Record<string, string> = {}
  for (const [, k, v] of (m?.[1] ?? '').matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) out[k] = v
  return out
}

function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

// [foreground, background, minimum ratio]
const pairs: [string, string, number][] = [
  ['color-text', 'color-bg', 4.5],
  ['color-text', 'color-surface', 4.5],
  ['color-text', 'color-surface-2', 4.5],
  ['color-muted', 'color-bg', 4.5],
  ['color-muted', 'color-surface', 4.5],
  ['color-muted', 'color-surface-2', 4.5],
  ['color-on-primary', 'color-primary', 4.5],
  ['color-on-accent', 'color-accent', 4.5],
  ['color-link', 'color-bg', 4.5],
  ['color-link', 'color-surface', 4.5],
  ['color-danger', 'color-surface', 4.5],
  ['color-success', 'color-surface', 4.5],
  ['color-border', 'color-bg', 3], // UI component boundary (WCAG 1.4.11)
  ['color-border', 'color-surface', 3],
  ['focus-ring', 'color-bg', 3],
  ['focus-ring', 'color-surface', 3],
  ['color-primary', 'color-bg', 3], // non-text brand marks
]

const hex = (n: number[]) => '#' + n.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
/** Foreground at `alpha` composited over `bg` (e.g. Tailwind opacity-90 text). */
const blend = (fg: string, bg: string, alpha: number) => hex(rgb(fg).map((v, i) => v * alpha + rgb(bg)[i] * (1 - alpha)))

describe.each([
  ['light', { ...block(':root') }],
  ['dark', { ...block(':root'), ...block("[data-theme='dark']") }],
])('AA contrast — %s', (_name, t) => {
  it.each(pairs)('%s on %s ≥ %s', (fg, bg, min) => {
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(min)
  })
})

// Axe cannot resolve text over gradients / semi-transparent text, so those cases are computed here.
describe.each([
  ['light', { ...block(':root') }],
  ['dark', { ...block(':root'), ...block("[data-theme='dark']") }],
])('AA contrast on tinted surfaces — %s', (_name, t) => {
  it('opacity-90 text on the brand panel (Home awards, blog CTA)', () => {
    expect(ratio(blend(t['color-on-primary'], t['color-primary'], 0.9), t['color-primary'])).toBeGreaterThanOrEqual(4.5)
  })
  it('footer CTA: opacity-90 white across its whole gradient', () => {
    for (const end of [t['brand-base'], '#1659d6']) expect(ratio(blend('#ffffff', end, 0.9), end)).toBeGreaterThanOrEqual(4.5)
  })
  it('hero gradient: text and muted text at both gradient stops', () => {
    for (const fg of ['color-text', 'color-muted']) for (const bg of ['color-bg', 'color-surface-2']) expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5)
  })
})
