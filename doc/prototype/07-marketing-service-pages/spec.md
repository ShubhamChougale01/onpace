# 07 Marketing & Service Pages — Spec

## Routes and data
| Route | Data |
|---|---|
| `/` | `site`, `services`, `blog` |
| `/about-us/` | `site` |
| `/services/` | `service-groups` |
| `/primary-services/` | `services`, `faqs` |
| `/for-your-need/` | `services` |
| `/for-your-industry/` | `industries` |
| `/same-day-delivery-services/`, `/next-day-delivery-services/`, `/rush-delivery-service/`, `/dedicated-courier-service/` | `services/{slug}` |
| `/package-sortation-systems/`, `/final-mile-delivery/`, `/home-delivery-solutions/`, `/ecommerce-delivery-solutions/`, `/mid-mile-delivery-services/`, `/white-glove-delivery-services/`, `/warehousing-distribution-services/` | `services/{slug}` |
| `/flower-delivery-toronto/`, `/christmas-tree-delivery-toronto/` | `services/{slug}` |

## Home section order
Hero · advantage cards · proven-solutions cards · trusted-by strip · count-up stats · 5-step how-it-works · tabbed service explorer · awards banner · timeline · solutions cards · 3 latest posts · quote form.

## Service template order
Hero + CTA → types → "What is…" → key features → why-choose stats → numbered steps → industries/coverage → benefits → FAQ → quote form.

## Industries (8 anchors)
LTL/FTL, Pick Pack & Ship, Alcohol, Pharmaceutical, Manufacturers, Retailers, E-Commerce Retailers, 3PL.

## Rules
Illustrative stats labelled in seed; trusted-by uses fictional marks; headings follow a single `h1`, ordered `h2`/`h3`.

## Acceptance
Every row above renders, is linked from menu/footer/in-page, and passes axe.
