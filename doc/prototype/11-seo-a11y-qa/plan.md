# 11 SEO, Accessibility & QA Hardening — Plan
**Phase 7 · Depends on:** all modules

## Goal
Meet the definition of done: accessible, discoverable, tested, and free of source-brand leakage.

## Scope
- In: prerender, sitemap/robots, JSON-LD, axe and Lighthouse passes, crawl, responsive checks, coverage table, README.
- Out: analytics, i18n.

## Approach
1. Add prerender and SEO files, validate structured data.
2. Run Playwright crawl with axe on every route and fix findings.
3. Lighthouse and responsive sweeps in light and dark.
4. Final banned-string scan, coverage table, README.

## Risks
- Client-rendered SEO → prerender; documented as a demo trade-off.
- Late a11y fixes → axe runs from Module 04 onward in CI.

## Exit criteria
All items in the definition of done in `spec.md` pass.
