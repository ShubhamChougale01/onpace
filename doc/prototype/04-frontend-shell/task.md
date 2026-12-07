# 04 Frontend Shell — Tasks
- [x] Route constants file and router with every route + 404 (`src/lib/routes.ts`, `App.tsx`; 36 static pages + `/blog/:slug/`)
- [x] Redirect `/trank-you/` → `/thank-you/`
- [x] Typed API client + TanStack Query provider (`src/api/`, `src/hooks/queries.ts`, `main.tsx`)
- [x] Layout with skip link and landmarks (`components/layout/Layout.tsx`)
- [x] Header: top bar, logo, menu, sticky behaviour, theme toggle, Track Your Order button
- [x] Services mega-menu (4 + 7 + 8 links, deep links to industry anchors), keyboard support
- [x] Mobile drawer with focus trap
- [x] Footer: CTA band, contact block, all links
- [x] Cookie banner (UI only, stored choice)
- [x] `Seo` component (title, description, canonical, OG) via react-helmet-async
- [x] Breadcrumbs component
- [x] Shared widgets: FAQ accordion, tabs (Module 02), count-up, scroll reveal, loading/error/empty states
- [x] Vitest tests for menu, theme and router redirects (49 tests) + Playwright e2e (6 tests, real Chromium)

**Status: DONE (2026-12-07)** — `make check` exits 0; `make e2e` 6/6 pass in Chromium (all 36 routes render with one h1, no console errors; keyboard menu; hash deep link; theme persists on reload; mobile drawer; redirect).
Notes:
- Page bodies are placeholders (`pages/Placeholder.tsx`); Modules 05–09 replace them. Header/footer contact reads `/site` and falls back to built-in fictional details when the API is offline.
- Real-browser run showed ArrowDown from the Services button lands on the "Primary Services" hub link (first link in DOM), not "Rush Delivery" — intended.
- E2E: `E2E_PORT=<port> make e2e` (default 5173; another process was already holding 5173 here). Playwright Chromium was downloaded. Not yet done: axe a11y sweep and a visual pass (Module 11).
- Theme-colour/`prefers-reduced-motion` handled for Reveal/CountUp; they are built but unused until page modules.
