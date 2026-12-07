# 03 Backend Core & Content API — Plan
**Phase 2 · Depends on:** 01 · **Unlocks:** 04–10

## Goal
A seeded FastAPI service that returns all site content (services, industries, FAQs, policies, settings, blog, jobs).

## Scope
- In: models, Alembic migrations, seed script and JSON, public read endpoints, error shape, tests.
- Out: forms (05), auth/tracking (06), admin writes (10).

## Approach
1. Model content tables, with flexible `sections` JSON on `service`.
2. Write seed JSON in batches by service group (primary, need, industry) using original copy.
3. Build read routers with Pydantic response schemas, then tests per endpoint.

## Risks
- Content volume → one JSON shape per service, shared by the template.
- Accidental copying of source text → write original copy; grep gate in Module 01.

## Exit criteria
Seeded API returns all content; pytest green; `/docs` accurate.
