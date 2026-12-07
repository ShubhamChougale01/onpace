# 11 SEO, Accessibility & QA Hardening — Tasks
- [x] Prerender step for all public routes
- [x] `sitemap.xml` and `robots.txt` generated from route constants
- [x] JSON-LD: Organization, LocalBusiness, FAQPage, BlogPosting
- [x] Canonical and Open Graph on every page
- [x] Playwright crawl: broken links, console errors
- [x] axe on every route, both themes
- [x] Lighthouse ≥ 90 (a11y, SEO, best practices)
- [x] Keyboard-only walkthrough of all key flows
- [x] Responsive sweep 360 → 1440+
- [x] Contrast audit in dark mode
- [x] Full pytest, Vitest, ruff, ESLint
- [x] Banned-string scan across repo
- [x] Coverage table (doc page → route → done) in `doc/`
- [x] Final README (Docker and local steps)
- [ ] Remove legacy `app/` once parity is confirmed

## Verification notes
- Parity is confirmed: `doc/COVERAGE.md` shows 34/34 buildable source pages built, 0 missing. `app/` is **not yet removed**: deletion is irreversible (no git history), so it waits for an explicit go-ahead (`rm -rf app`).
- axe: `frontend/e2e/qa.spec.ts`, 0 violations of any severity on 41 public routes + `/admin/login`, `/style`, 404 and 6 signed-in admin screens, in light and dark.
- Contrast: token pairs and gradient/semi-transparent cases are unit-tested in `src/styles/contrast.test.ts` (axe cannot resolve gradients).
- Lighthouse (`npm run lighthouse`, production build): accessibility 100, best-practices 100, SEO 92 on all 16 sampled routes. Performance is not gated (71–100).
- Not verified: `docker compose up --build`. The Docker daemon was not running here; the same start sequence (`alembic upgrade head`, seed, uvicorn, vite) was run locally against a fresh database.
- Fixes found by the gates: admin login had no `<main>`; `/style` content sat outside landmarks; duplicate "Get a quote" landmark name; first Tab skipped the skip link (focus was moved into `<main>` on initial load).
