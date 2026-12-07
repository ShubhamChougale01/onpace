# onpace prototype

A Canadian 3PL / courier marketing site with a small working back end: **FastAPI + SQLite** API and a **React 19 + Vite + Tailwind v4** front end.
It is a prototype: demo login and tracking stand in for a TMS, and there is no payment or email sending.

| Area | What you get |
|---|---|
| Public site | 36 static pages (home, about, services, industries, landing pages, careers, FAQs, policies, contact…) + blog |
| Forms | Quote, contact, feedback and freight request: validated on both sides, stored in SQLite, redirect to `/thank-you/` |
| Demo auth | Customer login (`/customer-login/`), `/my-account/`, shipment tracking (`/track-your-order/`) |
| Admin | `/admin`: submissions inbox, blog editor, jobs editor (admin role only, `noindex`) |
| Quality | WCAG 2.2 AA, light + dark theme, keyboard operable, SEO (sitemap, JSON-LD, prerender) |

Plans and per-module specs: [doc/prototype/README.md](doc/prototype/README.md). Page coverage: [doc/COVERAGE.md](doc/COVERAGE.md).

> `app/` is the **legacy** front-end prototype, kept only as a read-only reference. All new work lives in `backend/` and `frontend/`.

## Run with Docker

```bash
cp .env.example .env
docker compose up --build        # web http://localhost:5173 · API docs http://localhost:8000/docs
docker compose --profile preview up web-preview   # production build behind nginx on :8080
```

The API container migrates the database and loads the seed data on every start (`alembic upgrade head && python -m app.seed.seed`).
Seed data re-applies on restart, so edits to the **seeded** blog posts and jobs in the admin revert; posts and jobs you create yourself stay.

## Run locally

```bash
cp .env.example .env
# API (:8000)
cd backend && python3 -m venv .venv && . .venv/bin/activate && pip install -e ".[dev]"
alembic upgrade head && python -m app.seed.seed && uvicorn app.main:app --reload
# Web (:5173, /api is proxied to :8000), in a second shell
cd frontend && npm install && npm run dev
```

## Demo credentials (prototype only, never reuse)

| Who | Sign in at | Credentials |
|---|---|---|
| Admin | `/admin/login` | `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (`admin@onpace.example` / `change-me`) |
| Customer | `/customer-login/` | `demo@onpace.example` / `demo-pass-123` |
| Tracking | `/track-your-order/` | `ONB-100001`, `ONB-100002`, `ONB-100003` |

## Quality gates

| Gate | Command | Threshold |
|---|---|---|
| Lint + types + unit/API | `make check` | ruff, mypy, oxlint, `tsc`, pytest and Vitest green; banned-string scan clean |
| Browser suites | `make e2e` | Playwright: axe on every route in both themes (0 violations, including admin), crawl (0 broken internal links, 0 console errors), keyboard walkthrough, responsive sweep 360–1920 px, end-to-end flows |
| Lighthouse | `make lighthouse` | ≥ 90 in accessibility, SEO and best practices (production build) |
| Everything | `make qa` | all of the above |

`make e2e` needs the API running on :8000 with seed data. Set `LOGIN_RATE_LIMIT=1000` for the API when running it repeatedly (the sign-in limiter is 10/min/IP by default),
and `E2E_PORT=<port>` if 5173 is taken. First run: `cd frontend && npx playwright install chromium`.

Banned-string scan (`scripts/banned-strings.sh`): the source company's name, phone, address and copy must not appear in anything we ship. Patterns live in `scripts/banned-strings.txt`.

## SEO and prerendering

The site is a client-rendered SPA. For crawlers, `make prerender` builds it, then renders every public route in headless Chromium and writes real HTML to `frontend/dist/<route>/index.html`, plus `sitemap.xml` and `robots.txt` (`/admin` disallowed).

```bash
cd frontend
SITE_URL=https://example.com npm run build && SITE_URL=https://example.com npm run prerender   # API must be running
```

- Routes come from one list, `frontend/src/lib/routes.ts`; blog post URLs are read from the API.
- Each page sets a unique title, description, canonical and Open Graph tags; JSON-LD covers `Organization` + `LocalBusiness` (site-wide), `FAQPage` and `BlogPosting`.
- The nginx image serves prerendered files first and falls back to the SPA shell (`nginx.conf`).
- **Demo trade-off:** the prerendered HTML is a snapshot taken at build time, so CMS edits (blog, jobs) show to crawlers after the next prerender. The running app always shows live data. Hydration is a full client render, not `hydrateRoot`.

## Layout

```
backend/    FastAPI app (routers, models, schemas, seed JSON, Alembic migrations, pytest)
frontend/   React app (src/pages, src/components, src/lib/routes.ts) · e2e/ Playwright · scripts/ SEO + Lighthouse tooling
scripts/    banned-string scan, coverage table generator, placeholder PDFs
doc/        plans, per-module specs (doc/prototype), COVERAGE.md
app/        legacy reference prototype (to be removed)
```
