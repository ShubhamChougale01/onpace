# 06 Auth, Customer Login & Tracking — Plan
**Phase 4 · Depends on:** 03, 04 · **Unlocks:** 10

## Goal
Mock stand-ins for the external TMS: customer login, shipments list, public tracking lookup, all on seeded demo data.

## Scope
- In: JWT auth, seeded admin and customer, shipment tables, tracking and shipments endpoints, login/tracking/account pages.
- Out: registration, password reset, real TMS integration.

## Approach
1. Add user and shipment tables, seed two users and 2–3 shipments with events.
2. Implement login, `me`, tracking and `me/shipments`.
3. Build the pages with a visible "Demo data" banner and a reusable protected-route helper.

## Risks
- Demo mistaken for real → banner on each page.
- Weak default credentials → documented as demo only in `.env.example`.

## Exit criteria
Demo customer logs in and sees shipments; public tracking works; auth tests pass.
