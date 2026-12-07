# 08 Blog & Careers — Spec

## Data
`blog_post` (slug, title, excerpt, body markdown, category, author_id, published_at, cover_alt, status), `author`, `job` (title, location, type, description, apply_email, is_open). Schemas are defined in Module 03.

## API
`GET /blog?category=&page=` (page size 6) · `GET /blog/{slug}` · `GET /jobs`.

## Routes
| Route | Notes |
|---|---|
| `/blog/` | category chips, post cards, pagination |
| `/blog/:slug/` | h1, byline, rendered markdown (sanitised), related posts, CTA |
| `/careers/` | static sections from `site` |
| `/current-opportunities/` | table; empty state "No openings right now" with contact link |

## Rules
Markdown rendered with a sanitiser; cover images are abstract placeholders with alt text; apply links use `mailto:` to the fictional address.

## Acceptance
Five posts visible; unknown slug shows 404 page; empty-state toggle verified.
