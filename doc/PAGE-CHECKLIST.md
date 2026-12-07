# Page checklist (route → component → data)

Stack: Vite + React 19 + TypeScript + Tailwind v4 + React Router. App lives in `onpace/app`.

| Route | Component | Data |
|---|---|---|
| `/` | pages/Home | data/home.ts |
| `/about-us/` | pages/About | data/about.ts |
| `/services/` | pages/Services | data/site.ts |
| `/primary-services/` | pages/CombinedServices (primary) | data/services.ts |
| `/for-your-need/` | pages/CombinedServices (need) | data/services.ts |
| `/for-your-industry/` | pages/Industries (8 anchors) | data/industries.ts |
| 4 primary + 7 need service pages | pages/ServicePage (one template) | data/services.ts |
| `/flower-delivery-toronto/`, `/christmas-tree-delivery-toronto/` | pages/LandingPage | data/landing.ts |
| `/careers/`, `/current-opportunities/` | pages/Careers, Opportunities | data/jobs.ts |
| `/contact-us/`, `/faqs/`, `/trank-you/` | pages/Contact, Faqs, ThankYou | data/faqs.ts |
| `/blog/`, `/blog/:slug/` | pages/Blog, BlogPost | data/blog.ts |
| `/corporate-responsibility/` | pages/CorporateResponsibility | inline |
| `/data-security/`, `/multi-year-accessibility-plan-policy/`, `/privacy-policy/`, `/terms-condition/` | pages/PolicyPage | data/policies.ts |
| `/request-a-freight/` | pages/RequestFreight | – |
| `/cart/`, `/checkout/`, `/my-account/` | pages/Shells | – |
| `/customer-login/`, `/track-your-order/` | pages/Login, Track (TMS stand-ins) | – |

## Coverage (doc page → route → status)
All 37 doc pages minus the skipped leftovers (`/testing/`, `/test-dedicated-courier-service/`, `/left-sidebar/`, `-2` pages) are built. Verified by a headless crawl (46 routes incl. 15 blog posts, zero console errors, no dead links).

| # | Doc page | Route | Done |
|---|---|---|---|
| 1 | Home | `/` | ✅ |
| 2 | About Us | `/about-us/` | ✅ |
| 3 | Services hub | `/services/` | ✅ |
| 4 | Primary Services | `/primary-services/` | ✅ |
| 5 | For your Need | `/for-your-need/` | ✅ |
| 6 | For your Industry (8 anchors) | `/for-your-industry/` | ✅ |
| 7–10 | Same Day, Next Day, Rush, Dedicated | `/same-day-delivery-services/` `/next-day-delivery-services/` `/rush-delivery-service/` `/dedicated-courier-service/` | ✅ |
| 11–17 | Sortation, Final Mile, Home, E-Com, Mid-Mile, White Glove, Warehousing | `/package-sortation-systems/` `/final-mile-delivery/` `/home-delivery-solutions/` `/ecommerce-delivery-solutions/` `/mid-mile-delivery-services/` `/white-glove-delivery-services/` `/warehousing-distribution-services/` | ✅ |
| 18–19 | Flower, Christmas Tree landing | `/flower-delivery-toronto/` `/christmas-tree-delivery-toronto/` | ✅ |
| 20–21 | Careers, Current Opportunities | `/careers/` `/current-opportunities/` | ✅ |
| 22 | Contact Us (2 forms) | `/contact-us/` | ✅ |
| 23 | FAQs | `/faqs/` | ✅ |
| 24 | Corporate Responsibility | `/corporate-responsibility/` | ✅ |
| 25 | Data and Security (15 sections) | `/data-security/` | ✅ |
| 26 | AODA plan | `/multi-year-accessibility-plan-policy/` | ✅ |
| 27–28 | Privacy, Terms (placeholder copy) | `/privacy-policy/` `/terms-condition/` | ✅ |
| 29 | Request A Freight (working) | `/request-a-freight/` | ✅ |
| 30 | Thank You | `/trank-you/` | ✅ |
| 31–33 | Cart, Checkout, My account | `/cart/` `/checkout/` `/my-account/` | ✅ |
| 34 | Blog + 15 posts | `/blog/` `/blog/:slug/` | ✅ |
| – | Customer Login / Track Your Order (TMS stand-ins) | `/customer-login/` `/track-your-order/` | ✅ |

Run: `cd onpace/app && npm install && npm run dev` → http://localhost:5173
