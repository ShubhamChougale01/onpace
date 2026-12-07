# onpace — Clone Plan & Requirements

_Reference site: https://gologistics.net/ · Content source of truth: [gologistics-site-pages-and-features.md](gologistics-site-pages-and-features.md) · Status: requirements agreed via interview, 2026-12-06_

---

## 1. Decisions (interview log)

| # | Question | Decision |
|---|---|---|
| 1 | End goal | **Client demo / pitch.** Polished, clickable, believable. Not launched as a live business site. |
| 2 | Relation to Go Logistics | **Full rebrand.** New name, logo, palette, original copy, fictional contact details. No Go Logistics trademarks, logos, or copied text. |
| 3 | Backend | **FastAPI** (Python). |
| 4 | Frontend | **React** (Vite + TypeScript). |
| 5 | What the API powers | Form submissions · blog + jobs · service/page content · mock auth + tracking. |
| 6 | Database / admin | **SQLite** + a simple admin UI. |
| 7 | Existing prototype in `onpace/app` | **Rebuild from scratch** in a new structure. Old `app/` is kept read-only as a visual reference until parity, then removed. |
| 8 | Visual identity | **Three options proposed at a design checkpoint** (see §6); you pick one. |
| 9 | Pages | **All 37 minus junk** (skip `/testing/`, `/test-dedicated-courier-service/`, `/left-sidebar/`, `-2` duplicates). |
| 10 | Extras | **Dark mode** + **SEO & accessibility (WCAG AA / AODA)**. Not in scope: French/i18n, analytics. |
| 11 | Blog | **5 original sample posts.** |
| 12 | Delivery | **Docker Compose + local run.** |
| 13 | TMS (login, tracking) | **Mock stand-ins**, now backed by seeded demo data in the API. |

### Assumptions I made (change any of these before build starts)
1. Brand name is written **onpace** (matches the folder name; you typed "onbase"). Say if you want a different spelling.
2. Company profile stays **Canadian 3PL / courier** so the structure and service pages still make sense, but with a fictional HQ, phone and stats.
3. **Admin login** is one seeded demo admin account (credentials in `.env.example`), with no user management.
4. **Form emails are not sent.** Submissions are stored and shown in admin. An optional SMTP setting is left as a documented stub.
5. Cookie-consent banner is included as a simple UI (it is cheap and the original has one) but with no analytics behind it.
6. Cart / Checkout / My Account stay as clearly labelled demo shells.

---

## 2. Product scope

### In scope
- Public marketing site matching the original's **page set, navigation, section order and features**, rebranded.
- FastAPI backend serving content and accepting forms.
- Simple admin to read submissions and manage blog posts + jobs.
- Mock customer login + order tracking against seeded data.
- Dark mode, responsive (360 px → 1440 px+), accessible, SEO-ready.

### Out of scope (explicit)
Real TMS / order management · payments or real e-commerce · email sending · French or any i18n · analytics · live chat · real user registration · CMS for every page's layout (admin edits blog, jobs, and viewing submissions only; service copy is edited via seed files) · production hosting.

> "Service/page content from the API" means the services, industries, FAQs, stats, timeline and policies are stored in the DB (loaded from seed JSON) and the frontend renders them via API. It does **not** mean a full page-builder.

---

## 3. Architecture

```
onpace/
├── doc/                      # this plan + research
├── app/                      # LEGACY prototype (reference only, removed at parity)
├── backend/                  # FastAPI
│   ├── app/
│   │   ├── main.py           # app factory, CORS, routers
│   │   ├── core/             # config, security (JWT), db session
│   │   ├── models/           # SQLAlchemy models
│   │   ├── schemas/          # Pydantic request/response
│   │   ├── routers/          # content, forms, blog, jobs, auth, tracking, admin
│   │   └── seed/             # JSON seed data + seed.py
│   ├── tests/                # pytest
│   ├── pyproject.toml
│   └── Dockerfile
├── frontend/                 # React
│   ├── src/{pages,components,features,api,hooks,styles,lib}
│   ├── public/
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

### Tech stack
| Layer | Choice | Why |
|---|---|---|
| Frontend | React 19, Vite, TypeScript, React Router | Fast, matches what you chose. |
| Styling | Tailwind CSS v4 + CSS variables for tokens | Easy theming and dark mode. |
| Data fetching | TanStack Query | Caching, loading and error states. |
| Forms | React Hook Form + Zod | Validation shared in spirit with backend rules. |
| Icons / motion | Lucide, CSS transitions (honouring `prefers-reduced-motion`) | Light and accessible. |
| Backend | FastAPI, Pydantic v2, SQLAlchemy 2, Alembic | Standard stack. |
| DB | SQLite file (volume-mounted in Docker) | Zero setup. |
| Auth | JWT (python-jose or PyJWT), passlib/bcrypt | Admin and mock customer. |
| Admin UI | React routes under `/admin` (protected) | One stack to maintain; no extra framework. |
| Tests | pytest + httpx (API), Vitest + Testing Library (UI), Playwright (smoke/a11y with axe) | Covers the definition of done. |
| Tooling | ruff, mypy (light), ESLint/oxlint, Prettier | Consistency. |

### Runtime
- `docker compose up` → `api` (port 8000), `web` (port 5173 dev or nginx 8080 for built preview).
- Local: `uvicorn app.main:app --reload` and `npm run dev`, with a Vite proxy for `/api`.
- Config via `.env` (`DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGINS`).

---

## 4. Data model (SQLite)

| Table | Key fields |
|---|---|
| `service_group` | id, slug (`primary`, `need`, `industry`), title, sort |
| `service` | id, group_id, slug, nav_title, hero_title, hero_sub, summary, **sections (JSON: types, explainer, features, why-stats, steps, industries, benefits, coverage)**, meta_title, meta_desc, sort |
| `industry` | id, slug (anchor), title, blurb, bullets (JSON), sort |
| `faq` | id, question, answer, scope (`global`, or service slug), sort |
| `site_setting` | key, value (JSON): contact info, social links, hero copy, stats counters, timeline, trusted-by placeholders, awards banner |
| `policy_page` | id, slug, title, body (structured JSON / markdown) |
| `blog_post` | id, slug, title, excerpt, body (markdown), category, author_id, published_at, cover_alt, status |
| `author` | id, name, bio |
| `job` | id, title, location, type, description, apply_email, is_open |
| `quote_request` | id, name, email, moving_from, moving_to, message, source_page, referrer, created_at, status |
| `contact_message` | id, first/last name, email, phone, organization, request, created_at |
| `feedback` | id, first/last name, email, subject, message, created_at |
| `freight_request` | id, contact fields, pickup, dropoff, weight, service, notes, created_at |
| `user` | id, email, password_hash, role (`admin`, `customer`), name |
| `shipment` | id, tracking_no, customer_id, status, origin, destination, eta |
| `shipment_event` | id, shipment_id, status, location, note, occurred_at |

Seed script creates: admin + one demo customer, 2–3 demo shipments with event timelines, all services, industries, FAQs, 5 posts, 3 sample jobs (plus an "empty state" toggle), policies, site settings.

---

## 5. API contract (`/api/v1`)

**Public read**
- `GET /site` → settings (contact, socials, stats, timeline, nav groups)
- `GET /services`, `GET /services/{slug}`, `GET /service-groups`
- `GET /industries`
- `GET /faqs?scope=`
- `GET /policies/{slug}`
- `GET /blog?category=&page=` · `GET /blog/{slug}`
- `GET /jobs`

**Public write (rate-limited, validated, honeypot field)**
- `POST /forms/quote` · `POST /forms/contact` · `POST /forms/feedback` · `POST /forms/freight`
  → `201` with `{id}`; frontend redirects to `/thank-you`.

**Mock customer**
- `POST /auth/login` → JWT · `GET /auth/me`
- `GET /tracking/{tracking_no}` → public lookup, status + timeline (no auth, as on the original)
- `GET /me/shipments` → customer's demo shipments (auth)

**Admin (role `admin`)**
- `GET /admin/submissions?type=` (+ status update, CSV export)
- `POST/PUT/DELETE /admin/blog` · `POST/PUT/DELETE /admin/jobs`

Errors use one shape: `{ "error": { "code", "message", "fields?" } }`. Interactive docs at `/docs`.

---

## 6. Brand & design

### onpace identity (three options, chosen at the design checkpoint)
| Option | Mood | Base | Primary | Accent |
|---|---|---|---|---|
| **A. Midnight Route** | Premium, trustworthy | Navy `#0B1F3A` | Electric blue `#1D6BFF` | Orange `#FF6B1A` |
| **B. Forest Freight** | Calm, sustainable, Canadian | Deep green `#0F3D2E` | Teal `#12A594` | Amber `#F5A524` |
| **C. Graphite Signal** | Modern, techy, minimal | Graphite `#14161A` | Violet `#6D4AFF` | Lime `#B7F34A` |

Each option ships with: wordmark + simple glyph logo (SVG), favicon, hero treatment, and a one-page style tile. **Gate:** no page-level styling work starts until one is approved. Tokens live as CSS variables, so switching later is a one-file change.

### Design rules (apply to all options)
- Type: Inter or Plus Jakarta Sans body; a bold display face for headings.
- Look: large hero with animated route-line motif, glass cards, 16–24 px radii, soft shadows, count-up stats, sticky mega-menu.
- **Dark mode:** toggle in header, respects system preference, persisted in `localStorage` (wrapped in try/catch). All tokens defined for both themes.
- Motion respects `prefers-reduced-motion`.
- Images: generated or abstract placeholders. **No third-party brand logos** (replace the "Trusted by" strip with clearly fictional placeholder marks).

### Accessibility & SEO (hard requirements)
- WCAG 2.2 AA contrast in both themes; visible focus; full keyboard nav incl. mega-menu and accordions; skip link; semantic landmarks; alt text; form labels/errors announced (`aria-live`).
- Automated axe check in Playwright on every route must pass with zero serious/critical issues.
- Per-page `<title>` + meta description, canonical, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization`, `LocalBusiness`, `FAQPage`, `BlogPosting`), clean URLs, breadcrumbs.
- SEO note: because React is client-rendered, use `react-helmet-async` and a prerender step (e.g. `vite-plugin-prerender` or a small build-time script) so meta tags appear in static HTML for the demo.

---

## 7. Page inventory (route → component → data source)

Routes mirror the original slugs so the clone is easy to compare. Rebranded copy is original, written in the same structure.

### Global
| Component | Notes |
|---|---|
| Header | Top bar (phone, social, map link) · logo · menu: Home, About, **Services mega-menu (4 + 7 + 8)**, Careers, Contact, Customer Login, **Track Your Order** button · sticky · mobile drawer · theme toggle |
| Footer | CTA band · address/email/social · links: Home, About, Services, Latest Articles, Corporate Responsibility, FAQs, Privacy, Terms, Data & Security, Accessibility Plan, Complaints/Quote/Experience (→ Contact), Customer Login |
| Cookie banner | UI only |
| Shared Quote form | Name*, Moving From*, Email*, Moving To*, Message; hidden page/referrer; → `POST /forms/quote` → Thank You |
| FAQ accordion | Accessible disclosure pattern |
| Service template | hero + CTA → types → "What is…" → key features → why-choose stats → numbered steps → industries/coverage → benefits → FAQ → quote form |

### Pages
| # | Route | Page | Data |
|---|---|---|---|
| 1 | `/` | Home: hero · advantage cards · proven-solutions cards · trusted-by strip · count-up stats · 5-step how-it-works · tabbed service explorer · awards banner · timeline · solutions cards · 3 latest posts · quote form | `site`, `services`, `blog` |
| 2 | `/about-us/` | Intro, who we are, stats, what we do (9), who we serve (7), coverage, advantage blocks | `site` |
| 3 | `/services/` | Hub with 3 groups + quote form | `service-groups` |
| 4 | `/primary-services/` | Combined page (same day, next day, rush) + FAQ | `services`, `faqs` |
| 5 | `/for-your-need/` | Combined page with 7 anchored sections | `services` |
| 6 | `/for-your-industry/` | 8 anchored sections; menu deep-links | `industries` |
| 7–10 | `/same-day-delivery-services/` · `/next-day-delivery-services/` · `/rush-delivery-service/` · `/dedicated-courier-service/` | Service template | `services/{slug}` |
| 11–17 | `/package-sortation-systems/` · `/final-mile-delivery/` · `/home-delivery-solutions/` · `/ecommerce-delivery-solutions/` · `/mid-mile-delivery-services/` · `/white-glove-delivery-services/` · `/warehousing-distribution-services/` | Service template | `services/{slug}` |
| 18–19 | `/flower-delivery-toronto/` · `/christmas-tree-delivery-toronto/` | Landing-page template (partner types, 6-step process, areas, FAQ, form). Rename locale references to fictional-brand-safe wording but keep Toronto/GTA geography. | `services/{slug}` |
| 20 | `/careers/` | Mission, vision, values, benefits, CTA | `site` |
| 21 | `/current-opportunities/` | Jobs table with empty state + sample jobs | `jobs` |
| 22 | `/contact-us/` | Contact form + feedback form + HR block | forms |
| 23 | `/faqs/` | 11+ item accordion | `faqs` |
| 24 | `/corporate-responsibility/` | Supplier diversity, ethics, code of conduct with download buttons (generated placeholder PDFs, so no copied documents) | `policies` |
| 25 | `/data-security/` | 15-section policy (original wording) | `policies` |
| 26 | `/multi-year-accessibility-plan-policy/` | AODA-style plan, all sections | `policies` |
| 27–28 | `/privacy-policy/` · `/terms-condition/` | Original placeholder legal copy, marked "demo" | `policies` |
| 29 | `/request-a-freight/` | **Working** freight request form (broken on original) | forms |
| 30 | `/thank-you/` | Fix the original's misspelled slug. Keep a redirect from `/trank-you/` for parity. | – |
| 31–33 | `/cart/` · `/checkout/` · `/my-account/` | Demo shells, labelled | – |
| 34 | `/blog/` · `/blog/:slug/` | Index with category filter + post template, 5 posts | `blog` |
| – | `/customer-login/` · `/track-your-order/` | Mock TMS: login → `/my-account`; tracking number → status timeline. Banner: "Demo data". | `auth`, `tracking` |
| – | `/admin/*` | Login, submissions list/detail, blog and jobs CRUD | `admin` |
| – | `*` | 404 page | – |

Total: **~37 public routes** + admin + 404, matching the agreed "all 37 minus junk" scope.

---

## 8. Content rules
- **Never copy** Go Logistics text verbatim. Keep the same section structure and intent, write original copy, rename the company, and invent contact details (fictional phone in a reserved test range, fictional street address, `hello@onpace.example`).
- Real-world generic facts can stay (Toronto/GTA, Ontario cities, Canadian service concepts) because they are geography, not branding.
- Stats and timeline are **illustrative** and labelled in the seed as demo values.
- Blog: 5 original posts, ~600 words each, topics drawn from the original's themes (same-day vs rush, last-mile trends, choosing a 3PL, white-glove, e-commerce fulfilment), with one category and 2 authors.

---

## 9. Delivery plan (phases & gates)

| Phase | Work | Exit criteria |
|---|---|---|
| **0. Foundation** | Repo layout, Docker Compose, env, lint/test tooling, CI-style `make check` | `docker compose up` shows a hello page + `/docs` |
| **1. Brand checkpoint** | Three style tiles (§6); you choose | **Gate: brand approved** |
| **2. Backend core** | Models, migrations, seed, content + blog + jobs + FAQ endpoints, tests | Seeded API returns all content; pytest green |
| **3. Frontend shell** | Tokens, dark mode, header/mega-menu, footer, layout, routing, API client, SEO helper | All routes render placeholders; keyboard nav on menu works |
| **4. Forms + auth + tracking** | 4 form endpoints, validation, thank-you flow, mock login, tracking lookup, admin API | Every form stores a row and redirects; tracking demo works |
| **5. Pages** | Home → service template ×11 → industry/combined → About/Contact/FAQ → careers/jobs → blog → policies → landing → utility | Coverage table 100 % |
| **6. Admin UI** | Submissions, blog CRUD, jobs CRUD | Admin can view a submitted quote and publish a post |
| **7. Hardening** | axe a11y pass, Lighthouse (target ≥ 90 a11y/SEO/best-practices), responsive checks, link crawl, prerender, README | Definition of done met |

Suggested order of effort (relative): backend 20 % · shell/design system 20 % · pages 35 % · admin 10 % · QA/a11y/SEO 15 %.

---

## 10. Definition of done
1. `docker compose up` starts API + web with seed data; README documents local run too.
2. Every route in §7 exists, is reachable from header, footer or in-page links, and has a unique title/description.
3. All four forms validate on client and server, persist to SQLite, and redirect to Thank You. Honeypot and basic rate limit active.
4. Demo customer can log in, see shipments and run a public tracking lookup with a timeline.
5. Admin can see submissions and create, edit and delete blog posts and jobs.
6. Dark mode works on every page with AA contrast; keyboard-only use is possible throughout.
7. Playwright crawl: zero broken internal links, zero console errors, axe zero serious/critical.
8. pytest and Vitest suites pass; `ruff` and ESLint clean.
9. No Go Logistics name, logo, phone, address or verbatim copy remains anywhere (checked by a grep script in `make check`).
10. A coverage table (doc page → route → done) is committed in `doc/`.

---

## 11. Risks & mitigations
| Risk | Mitigation |
|---|---|
| Copying text/branding from a real company | Full-rebrand rule, original copy, automated grep for banned strings, fictional contact data |
| Client-rendered SEO weakness | Prerender step + helmet; documented as a demo trade-off (Next.js would be the production upgrade) |
| Content volume (37 pages × original copy) | One service template + JSON seed; write content in batches by group |
| Scope creep into real TMS | Demo-data label and explicit out-of-scope list |
| Legacy `app/` confusion | Marked LEGACY; deleted at parity |
| SQLite concurrency | Acceptable for demo; connection string is swappable to Postgres without code change |

## 12. Inputs I still need from you (non-blocking until noted)
- **Brand choice** A / B / C (needed at Phase 1 gate).
- Confirm spelling **onpace** and any tagline you want.
- Anything in the "Assumptions" list (§1) you want changed.
