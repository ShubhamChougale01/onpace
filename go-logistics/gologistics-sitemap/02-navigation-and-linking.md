# 2. How pages connect (navigation and routing)

## Global header menu (appears on every page, 19 links)

- [`/`](https://gologistics.net/)
- [`/about-us/`](https://gologistics.net/about-us/)
- [`/services/`](https://gologistics.net/services/)
- [`/primary-services/`](https://gologistics.net/primary-services/)
- [`/rush-delivery-service/`](https://gologistics.net/rush-delivery-service/)
- [`/same-day-delivery-services/`](https://gologistics.net/same-day-delivery-services/)
- [`/next-day-delivery-services/`](https://gologistics.net/next-day-delivery-services/)
- [`/dedicated-courier-service/`](https://gologistics.net/dedicated-courier-service/)
- [`/for-your-need/`](https://gologistics.net/for-your-need/)
- [`/package-sortation-systems/`](https://gologistics.net/package-sortation-systems/)
- [`/final-mile-delivery/`](https://gologistics.net/final-mile-delivery/)
- [`/home-delivery-solutions/`](https://gologistics.net/home-delivery-solutions/)
- [`/ecommerce-delivery-solutions/`](https://gologistics.net/ecommerce-delivery-solutions/)
- [`/mid-mile-delivery-services/`](https://gologistics.net/mid-mile-delivery-services/)
- [`/white-glove-delivery-services/`](https://gologistics.net/white-glove-delivery-services/)
- [`/warehousing-distribution-services/`](https://gologistics.net/warehousing-distribution-services/)
- [`/for-your-industry/`](https://gologistics.net/for-your-industry/)
- [`/careers/`](https://gologistics.net/careers/)
- [`/contact-us/`](https://gologistics.net/contact-us/)

## Global footer (appears on every page, 22 links)

- [`/about-us/`](https://gologistics.net/about-us/)
- [`/services/`](https://gologistics.net/services/)
- [`/rush-delivery-service/`](https://gologistics.net/rush-delivery-service/)
- [`/same-day-delivery-services/`](https://gologistics.net/same-day-delivery-services/)
- [`/next-day-delivery-services/`](https://gologistics.net/next-day-delivery-services/)
- [`/dedicated-courier-service/`](https://gologistics.net/dedicated-courier-service/)
- [`/package-sortation-systems/`](https://gologistics.net/package-sortation-systems/)
- [`/final-mile-delivery/`](https://gologistics.net/final-mile-delivery/)
- [`/home-delivery-solutions/`](https://gologistics.net/home-delivery-solutions/)
- [`/ecommerce-delivery-solutions/`](https://gologistics.net/ecommerce-delivery-solutions/)
- [`/mid-mile-delivery-services/`](https://gologistics.net/mid-mile-delivery-services/)
- [`/white-glove-delivery-services/`](https://gologistics.net/white-glove-delivery-services/)
- [`/warehousing-distribution-services/`](https://gologistics.net/warehousing-distribution-services/)
- [`/for-your-industry/`](https://gologistics.net/for-your-industry/)
- [`/contact-us/`](https://gologistics.net/contact-us/)
- [`/blog/`](https://gologistics.net/blog/)
- [`/corporate-responsibility/`](https://gologistics.net/corporate-responsibility/)
- [`/faqs/`](https://gologistics.net/faqs/)
- [`/privacy-policy/`](https://gologistics.net/privacy-policy/)
- [`/terms-condition/`](https://gologistics.net/terms-condition/)
- [`/data-security/`](https://gologistics.net/data-security/)
- [`/multi-year-accessibility-plan-policy/`](https://gologistics.net/multi-year-accessibility-plan-policy/)

Because header and footer are identical everywhere, **every page links to every other main page**. The tables below only show links that are *extra* to the header and footer.

## Page-specific (in-content) links

| From page | Links to | Notes |
|---|---|---|
| `/` Home | Latest 3 posts: `/how-much-does-ecommerce-fulfilment-cost-in-ontario/`, `/how-to-find-best-mattress-delivery-company-toronto/`, `/what-is-pharmaceutical-logistics/`; `/category/logistics/`; `/category/delivery/`; `/2026/00/` | `/2026/00/` is a malformed date-archive link that redirects back to Home |
| `/testing/` | Same as Home | Exact clone of the home page |
| `/about-us/` | `/contact` (redirects to `/contact-us/`), `/track-your-order` | **`/track-your-order` returns 404** |
| `/services/` | `/mid-mile-delivery-solutions/` | **404**; the real page is `/mid-mile-delivery-services/` |
| `/flower-delivery-toronto/` | `/flower-delivery-services-toronto/` | **404** (self-reference with wrong slug) |
| `/same-day-delivery-services/` | `/flower-delivery-services-toronto/` | **404**; should point to `/flower-delivery-toronto/` |
| `/ecommerce-delivery-solutions/` | `/flower-delivery-services-toronto/` | **404** |
| `/careers/` | `/current-opportunities/` | Careers is the entry point to job listings |
| `/left-sidebar/` | Posts: `warehouse-capacity-holds-steady...`, `2025-logistics-outlook...`, `canada-grants-auto-tariff-relief...`, `rush-delivery-for-business`, `last-mile-delivery-trends`; categories: logistics, global, market, shipments, delivery | Blog-style template page |
| `/blog/` | Latest posts (e.g. `20-years-of-go-logistics...`, `furniture-shipping-cost-ontario`, `how-to-compare-shipping-carrier-rates...`, `professional-packing-services-toronto...`), `/category/global/`, `/category/logistics/`, `/category/delivery/` | Blog index |

Pages with **no extra links beyond header/footer**: Contact Us, FAQs, Current Opportunities, Primary Services, For Your Need, For Your Industry, Corporate Responsibility, Data and Security, AODA policy, Privacy Policy, Terms, Request A Freight, Thank You, Cart, Checkout, My account (and their `-2` duplicates), Test Dedicated Courier Service, and the individual service pages not listed above.

## Typical user journeys

1. **Home -> Services menu -> service page -> Contact Us** (header on every page).
2. **Home -> Careers -> Current Opportunities** (the only in-content path to jobs; Current Opportunities is *not* in the header or footer).
3. **Any page -> footer -> Blog -> post** (the blog is only reachable from the footer and from Home/sidebar post links).
4. **Any blog post -> 3 "recent posts" -> other posts / categories** (see file 04).
5. **Request A Freight -> Thank You** is the form flow, but neither page is linked from the menus; they are reached directly or from external ads/forms.

## External links

LinkedIn, Instagram, Facebook (social icons); Google Maps (office location); `tms.gologistics.net` (client TMS / tracking portal on a subdomain, a separate application not crawled here); `enterproductions.ca` (web developer credit); plus references inside blog posts (canada.ca, sciencedirect.com, and similar).
