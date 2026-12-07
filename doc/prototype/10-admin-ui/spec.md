# 10 Admin UI — Spec

## API (role `admin`)
| Method | Path | Notes |
|---|---|---|
| GET | `/admin/submissions?type=quote\|contact\|feedback\|freight&page=` | newest first |
| PATCH | `/admin/submissions/{type}/{id}` | status: `new`, `read`, `done` |
| GET | `/admin/submissions/export?type=` | CSV |
| POST / PUT / DELETE | `/admin/blog`, `/admin/blog/{id}` | slug unique, status draft/published |
| POST / PUT / DELETE | `/admin/jobs`, `/admin/jobs/{id}` | `is_open` toggle |

## Routes
`/admin/login` · `/admin` (dashboard counts) · `/admin/submissions` · `/admin/blog` · `/admin/blog/new|:id` · `/admin/jobs` · `/admin/jobs/new|:id`

## Rules
Admin pages use `noindex`; tokens in memory; all mutations return the updated record; deletes need confirmation; forms validated with Zod and server errors mapped to fields.

## Acceptance
Matrix: anonymous 401, customer 403, admin 200 on every route; CRUD verified end to end.
