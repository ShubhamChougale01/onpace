# 03 Backend Core & Content API — Spec

## Tables
| Table | Fields |
|---|---|
| service_group | id, slug (`primary`/`need`/`industry`), title, sort |
| service | id, group_id, slug, nav_title, hero_title, hero_sub, summary, sections JSON, meta_title, meta_desc, sort |
| industry | id, slug, title, blurb, bullets JSON, sort |
| faq | id, question, answer, scope (`global` or service slug), sort |
| site_setting | key, value JSON |
| policy_page | id, slug, title, body JSON/markdown |
| blog_post | id, slug, title, excerpt, body md, category, author_id, published_at, cover_alt, status |
| author | id, name, bio |
| job | id, title, location, type, description, apply_email, is_open |

`service.sections` keys: `types`, `explainer`, `features`, `why_stats`, `steps`, `industries`, `benefits`, `coverage`.

## Endpoints (`/api/v1`, GET)
`/site` · `/service-groups` · `/services` · `/services/{slug}` · `/industries` · `/faqs?scope=` · `/policies/{slug}` · `/blog?category=&page=` · `/blog/{slug}` · `/jobs`

## Error shape
`{ "error": { "code": "not_found", "message": "...", "fields": {} } }`

## Rules
Only `published` posts are public; stats and timeline marked illustrative; contact data fictional (`hello@onpace.example`, reserved phone range).

## Acceptance
All endpoints 200 with seed data; unknown slug returns 404 shape; tests green.
