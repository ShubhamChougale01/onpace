# onpace Prototype — Module Plans

Split of [../onpace-clone-plan.md](../onpace-clone-plan.md) into build modules. Each module folder holds:
- `plan.md` — goal, scope, approach, risks, exit criteria
- `task.md` — checklist of work items
- `spec.md` — tables, endpoints, routes, rules, acceptance

Content source: [../gologistics-site-pages-and-features.md](../gologistics-site-pages-and-features.md). Rebrand rules apply everywhere (original copy, fictional contact data).

## Modules
| # | Module | Phase | Depends on | Status |
|---|---|---|---|---|
| 01 | [Foundation & DevOps](01-foundation-devops/plan.md) | 0 | – | ✅ Done |
| 02 | [Brand & Design System](02-brand-design-system/plan.md) | 1 (gate) | – | ✅ Done |
| 03 | [Backend Core & Content API](03-backend-core-content-api/plan.md) | 2 | 01 | ✅ Done |
| 04 | [Frontend Shell](04-frontend-shell/plan.md) | 3 | 01, 02, 03 | ✅ Done |
| 05 | [Forms & Submissions](05-forms-submissions/plan.md) | 4 | 03, 04 | ✅ Done |
| 06 | [Auth, Customer Login & Tracking](06-auth-tracking/plan.md) | 4 | 03, 04 | ✅ Done |
| 07 | [Marketing & Service Pages](07-marketing-service-pages/plan.md) | 5 | 03, 04, 05 | ✅ Done |
| 08 | [Blog & Careers](08-blog-careers/plan.md) | 5 | 03, 04 | ✅ Done |
| 09 | [Policies, Legal & Utility Pages](09-policies-utility-pages/plan.md) | 5 | 03, 04 | ✅ Done |
| 10 | [Admin UI](10-admin-ui/plan.md) | 6 | 03, 05, 06, 08 | ✅ Done |
| 11 | [SEO, Accessibility & QA](11-seo-a11y-qa/plan.md) | 7 | all | 🟡 Done except: legacy `app/` removal (awaiting go-ahead), Docker build not verified |

Build order: `01 → 02 (gate) → 03 → 04 → 05 + 06 → 07 / 08 / 09 → 10 → 11`

Open inputs: brand choice A/B/C · confirm "onpace" spelling and tagline · master plan §1 assumptions.
