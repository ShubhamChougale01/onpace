# 10 Admin UI — Plan
**Phase 6 · Depends on:** 03, 05, 06, 08 · **Unlocks:** 11

## Goal
A simple protected admin where one seeded admin can read submissions and manage blog posts and jobs.

## Scope
- In: admin login, submissions list/detail/status/CSV, blog CRUD, jobs CRUD.
- Out: user management, page builder, service copy editing.

## Approach
1. Add admin-only API routes guarded by the `admin` role.
2. Build `/admin/*` React routes with a table/form kit.
3. Reuse the auth context and ProtectedRoute from Module 06.

## Exit criteria
Admin can view a submitted quote and publish a post; non-admins get 403; permission tests pass.
