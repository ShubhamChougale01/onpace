# 05 Forms & Submissions — Plan
**Phase 4 · Depends on:** 03, 04 · **Unlocks:** 07, 10

## Goal
Four working forms that validate on client and server, persist to SQLite, and redirect to Thank You.

## Scope
- In: quote, contact, feedback and freight endpoints and UIs, honeypot, rate limit, Thank You page.
- Out: sending email (documented SMTP stub only); admin viewing (10).

## Approach
1. Model the four tables and Pydantic schemas with shared validation rules.
2. Add endpoints with a honeypot field and a simple in-memory rate limiter.
3. Build reusable form components with Zod mirroring the server rules.
4. Embed the Quote form in all required pages; build Contact, Feedback and Freight pages.

## Risks
- Spam → honeypot plus rate limit.
- Client/server rule mismatch → keep the rules table in `spec.md` as the single reference.

## Exit criteria
Each form stores a row and redirects; honeypot and rate limit active; tests cover valid, invalid and spam.
