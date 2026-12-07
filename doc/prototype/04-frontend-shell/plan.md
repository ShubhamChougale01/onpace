# 04 Frontend Shell — Plan
**Phase 3 · Depends on:** 01, 02, 03 · **Unlocks:** 05–10

## Goal
Every route renders inside a finished layout (header, footer, theme, SEO), with placeholder bodies where pages are not built yet.

## Scope
- In: routing, API client, layout, mega-menu, footer, cookie banner, theme toggle, shared widgets, SEO helper.
- Out: page content (07–09), forms (05).

## Approach
1. Set up router with all routes, 404, and `/trank-you/` redirect.
2. Build header and mobile drawer with keyboard-accessible mega-menu.
3. Add TanStack Query client, typed API layer and shared loading/error states.
4. Add the SEO component and shared widgets.

## Risks
- Mega-menu accessibility → test with keyboard early.
- Route/link drift → single route constants file feeding menu, footer and sitemap.

## Exit criteria
All routes render placeholders; mega-menu works by keyboard; theme toggle persists.
