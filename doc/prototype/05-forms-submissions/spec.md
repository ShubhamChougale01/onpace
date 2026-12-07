# 05 Forms & Submissions — Spec

## Tables
| Table | Fields |
|---|---|
| quote_request | id, name, email, moving_from, moving_to, message, source_page, referrer, status, created_at |
| contact_message | id, first_name, last_name, email, phone, organization, request, created_at |
| feedback | id, first_name, last_name, email, subject, message, created_at |
| freight_request | id, contact fields, pickup, dropoff, weight, service, notes, created_at |

## Endpoints
`POST /api/v1/forms/{quote|contact|feedback|freight}` → `201 {id}`; `422` uses the standard error shape with `fields`.

## Validation
| Form | Required |
|---|---|
| Quote | name, moving_from, email, moving_to |
| Contact | first/last name, email, request |
| Feedback | first/last name, email, subject, message |
| Freight | name, email, phone, pickup, dropoff, weight, service |

Honeypot field `website` must be empty; otherwise return 201 without storing. Rate limit: 5 submissions per minute per IP.

## UI
Labels on all inputs, required marked, errors linked via `aria-describedby`, summary in `aria-live="polite"`, disabled submit while pending, redirect to `/thank-you/`.

## Acceptance
Rows appear in SQLite for each form; spam submissions are not stored.
