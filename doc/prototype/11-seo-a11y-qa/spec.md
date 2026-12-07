# 11 SEO, Accessibility & QA Hardening — Spec

## SEO
Unique `<title>` and description per route · canonical · Open Graph · `sitemap.xml` · `robots.txt` (disallow `/admin`) · JSON-LD (`Organization`, `LocalBusiness`, `FAQPage`, `BlogPosting`) · breadcrumbs · clean URLs · prerender via build script.

## Accessibility (WCAG 2.2 AA / AODA)
AA contrast both themes · visible focus · keyboard operation for menu, accordions, tabs, drawer · skip link · landmarks · alt text · labels and `aria-live` errors · reduced motion.

## Test gates
| Gate | Threshold |
|---|---|
| axe | 0 serious/critical on every route |
| Crawl | 0 broken internal links, 0 console errors |
| Lighthouse | ≥ 90 a11y, SEO, best practices |
| Unit/API | pytest and Vitest green |
| Lint | ruff and ESLint clean |
| Brand scan | no Go Logistics name, logo, phone, address, verbatim copy |

## Definition of done
1. `docker compose up` runs API + web with seed data.
2. Every route exists, is linked, has unique title/description.
3. Four forms validate, persist, redirect.
4. Demo login and tracking work.
5. Admin manages submissions, blog, jobs.
6. Dark mode and keyboard use work everywhere.
7. All gates above pass.
8. Coverage table committed.
