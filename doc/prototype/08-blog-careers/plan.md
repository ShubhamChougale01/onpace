# 08 Blog & Careers — Plan
**Phase 5 · Depends on:** 03, 04 · **Unlocks:** 10, 11

## Goal
Blog index and post pages plus careers and job listings, all from the API.

## Scope
- In: blog index with category filter, post template, 5 sample posts, careers page, jobs table with empty state.
- Out: admin CRUD (10).

## Approach
1. Write 5 original ~600-word posts and 2 authors in seed.
2. Build blog index (filter, pagination) and post template with `BlogPosting` JSON-LD.
3. Build careers content from `site` settings and the jobs table with an empty-state toggle.

## Exit criteria
Posts and jobs render from the API; filter works; empty state appears when no open jobs.
