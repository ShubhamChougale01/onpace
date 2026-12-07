# 5. Issues found

## Broken internal links (404)

| Found on | Link | Likely intended target |
|---|---|---|
| About Us | `/track-your-order` | tms.gologistics.net tracking portal, or remove |
| Services | `/mid-mile-delivery-solutions/` | `/mid-mile-delivery-services/` |
| Same Day Delivery, E-commerce Delivery, Flower Delivery | `/flower-delivery-services-toronto/` | `/flower-delivery-toronto/` |
| Post: why-choose-third-party-flower-delivery-services-toronto | `/flower-delivery-service-toronto/` | `/flower-delivery-toronto/` |
| Post: fastest-shipping-service-in-canada | `/mid-mile-delivery-solutions/` | `/mid-mile-delivery-services/` |
| Post: time-to-switch-logistics-providers-warning-signs | `/dedicated-courier-services/` | `/dedicated-courier-service/` |

## Redirects in links

`/contact` -> `/contact-us/`, `/for-your-industry` -> `/for-your-industry/`, `/2026/00/` -> Home.

## Orphan or hard-to-reach pages (not in header or footer)

`/current-opportunities/` (only via Careers), `/flower-delivery-toronto/`, `/christmas-tree-delivery-toronto/`, `/request-a-freight/`, `/trank-you/`, `/left-sidebar/`.

## Clean-up candidates (duplicates, tests, typos)

`/cart-2/`, `/checkout-2/`, `/my-account-2/`, `/testing/`, `/test-dedicated-courier-service/`, `/left-sidebar/`, slug typo `/trank-you/`, and post `navigating-the-new-logistics-landscape...-2` (a `-2` duplicate slug).

## Method and limits

Links were read from the server HTML of each page (header, footer and body). Links added by JavaScript after load, forms, and the `tms.gologistics.net` subdomain are not included. Blog archive pagination was not followed.
