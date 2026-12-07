# 02 Brand & Design System — Tasks
- [x] Style tile A: Midnight Route — realised as the live style page `/style` (wordmark, palette, type, hero)
- [-] Style tile B: Forest Freight — skipped (option A chosen)
- [-] Style tile C: Graphite Signal — skipped (option A chosen)
- [x] **Gate:** user chose brand A, "onpace" spelling confirmed; tagline "Move it on pace." (default, changeable)
- [x] Final logo + glyph SVG, favicon (`Logo.tsx`, `public/favicon.svg`, `public/logo-glyph.svg`)
- [x] `tokens.css`: colour, type scale, radius, shadow, spacing; light + dark (`[data-theme="dark"]`)
- [x] Verify AA contrast for all token pairs in both themes (`src/styles/contrast.test.ts`, runs in `make check`; it caught and fixed a 2.7:1 border)
- [x] Fonts loaded locally (Plus Jakarta Sans + Sora via @fontsource)
- [x] Base components: Button, Card (glass), Badge, Accordion, Tabs, Input/Select/Textarea, Section, Hero (`src/components/ui/`)
- [x] Route-line hero animation honouring `prefers-reduced-motion`
- [x] Placeholder image set and fictional "trusted by" marks

**Status: DONE (2026-12-07)** — `make check` exits 0 (35 frontend tests incl. 34 contrast checks); build passes; `/style` served by dev server.
Notes: not yet eyeballed in a browser or run through axe (axe/Playwright sweep is Module 11). Theme toggle + no-flash script are implemented; placeholder SVGs are `public/placeholders/hero.svg` and `card.svg`.
