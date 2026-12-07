# 03 Backend Core & Content API — Tasks
- [x] SQLAlchemy base, session, config (`app/core/db.py`, `config.py`)
- [x] Models: service_group, service, industry, faq, site_setting, policy_page, blog_post, author, job (`app/models/content.py`)
- [x] Alembic initial migration (`migrations/versions/0001_*`; test proves it matches the models)
- [x] Pydantic schemas for each response (`app/schemas/content.py`)
- [x] Routers: `/site`, `/services`, `/services/{slug}`, `/service-groups`, `/industries`, `/faqs`, `/policies/{slug}`, `/blog`, `/blog/{slug}`, `/jobs` (`app/routers/content.py`)
- [x] Unified error handler `{error:{code,message,fields?}}` (`app/core/errors.py`)
- [x] Seed JSON: site settings, nav groups, stats, timeline, awards (`seed/site.json`)
- [x] Seed JSON: 4 primary + 7 need services, 2 landing pages, 8 industries (`services.json`, `industries.json`)
- [x] Seed JSON: 11+ FAQs (36: 11 global + per-service)
- [x] Seed JSON: policies — data security (15 sections), AODA, privacy, terms, corporate responsibility
- [x] Seed JSON: 5 published blog posts + 1 draft (to prove drafts stay private), 2 authors, 3 jobs, empty-jobs toggle (`site_setting.jobs_show_sample`)
- [x] `seed.py` idempotent (tested: running twice leaves counts unchanged)
- [x] pytest + httpx tests for every endpoint, including 404 and 422 shapes (23 tests)

**Status: DONE (2026-12-07)** — `make check` exits 0; all 11 endpoints return 200 on a migrated + seeded SQLite DB, unknown slug returns the 404 shape.
Notes:
- Seed content was converted from the legacy `app/src/data/*.ts` with a one-off script, with phone/address/email swapped for fictional values (`+1-905-555-0142`, `hello@onpace.example`, 100 Harbour Way). The banned-strings gate passes over the seed.
- Stats and timeline are flagged `illustrative: true`.
- Docker `CMD` now runs migrate + seed + uvicorn, but the image itself still hasn't been built/run.
- Corporate-responsibility copy was written fresh; privacy/terms are placeholder copy carried over from the legacy prototype.
