# Clone guide: rebuilding the Dispatch marketing site and understanding the product

> Scope: this guide covers the **public marketing site** in full detail, and the **product** only as far as the marketing pages describe it. The real Dispatch web app, driver app and APIs are behind login and were not inspected, so the data model and screens below are **inferred** from the UI mock-ups and the changelog.

## 1. What to build (marketing site)

### Routes
```
/dispatch                       home
/dispatch/plan-routes           feature
/dispatch/manage-delivery       feature
/dispatch/delight-recipients    feature
/dispatch/improve-operations    feature
/dispatch/dispatchers           audience
/dispatch/drivers               audience
/dispatch/recipients            audience
/dispatch/clients               audience
/dispatch/client-portal         feature (Connect)
/dispatch/pricing               pricing + calculator
/dispatch/customers             hub
/dispatch/customers/:slug       case study
/dispatch/product-updates       changelog
/dispatch/product-updates/:slug changelog entry
/dispatch/resources             hub with filters
/dispatch/blog                  list + categories + search
/dispatch/blog/:slug            post
/dispatch/route-optimization    long-form guide
/dispatch/contact-us            support/sales
/careers /terms /privacy        shared Spoke company pages
```

### Page templates (build these 6, reuse everywhere)
1. **Home:** hero with email form → screenshot → testimonials → audience tiles → feature cards → CTA band.
2. **Feature page:** eyebrow, H1, sub-copy, screenshot, rolling counters, testimonial, 3 to 7 feature blocks with small UI crops.
3. **Audience page:** switcher, H1, CTAs, stat trio, visual, problem cards, solution blocks (see `06-audience-dispatchers.md`).
4. **Pricing:** toggle, slider, 3 cards (see `11-pricing.md`).
5. **Content hub:** filter pills, search, card grid (blog, resources, customers).
6. **Article:** narrow reading column, headings with anchors, pull quotes.

### Suggested stack
Any modern static or SSR framework (Next.js or Astro) with Tailwind; the original appears to use utility classes (Tailwind-style names were visible on Connect). Rolling counters need a small animation (CSS translate on digit strips). Pricing calculator is a client-side component. Blog and customers from a headless CMS or markdown files.

### Build order
1. Tokens (see `16-design-system.md`) and the header/footer/CTA band.
2. Home page.
3. One feature page, then reuse its template for the other three.
4. One audience page, then reuse.
5. Pricing.
6. Hubs and templates (customers, resources, blog, product updates).
7. Contact page; wire the email form and "Try for free" to your signup.

## 2. What the product does (inferred model)

### Entities
| Entity | Key fields seen in the UI |
|---|---|
| **Team / depot** | name, depot address (e.g. "Bronx depot") |
| **User** | role (driver, dispatcher, depot manager, client), invite state (Invite sent / joined), team |
| **Driver** | name, email, team, start time, start location, assigned zone, scheduled routes |
| **Route** | date, driver, depot, stops, optimisation preference ("Maximize efficiency"), start/end times, finish ETA, distance |
| **Stop** | address (validated), recipient, type (pickup or delivery), duration, time window, priority (e.g. First), notes (shared), delivery service, barcode(s), package count and size/type tags, status (Scheduled, In progress, Delivered, Failed), ETA, POD flag, linked pickup/delivery, custom data (Premium) |
| **Order** (client side) | Order ID, client, source (Shopify, spreadsheet, API, manual), status (Draft, Submitted, Scheduled, In progress, Delivered, Failed), label, due date |
| **Delivery service** | name, SLA (8H, 24H, 72H), cutoff time, price |
| **Event** | timestamped audit entries (loaded, route started, priority set, POD set, delivered) |
| **Proof of delivery** | photos, signature, timestamp, GPS |
| **Notification template** | channel (SMS or email), trigger (route start, driver close, delivered), language, merge fields (customer name, seller name, driver name, earliest/latest time, date, queue position, tracking link, products, seller order ID, team name) |
| **Plan** | Starter / Premium / Expert, included stops, extra-stop rate, billing period |

### Core flows
1. **Import stops:** spreadsheet, API, Shopify, manual, driver (search/voice/scan), or client via portal; address validation on import.
2. **Plan:** group stops into routes, assign drivers (optionally by zone), run optimisation, review in a map and list.
3. **Execute:** driver app navigates with Google Maps; per stop: scan, deliver or fail, capture POD; dispatcher can reassign or reorder live.
4. **Notify and track:** SMS/email at key moments and a public tracking link with dynamic ETA, queue position and recipient instructions.
5. **Close and report:** missed stops rolled forward, POD review, analytics (attempts, success rate, per driver, per stop type), export by delivery service.
6. **Client portal:** clients see status, POD, notes and upload orders; courier can grant read-only access.

### Integrations named on the site
Shopify (import), Google Maps (driver navigation), Android Auto and Apple CarPlay, Twilio (SMS), public API, Zapier, Cloudflare, Google Cloud Platform, FullStory, Chartmogul (per the Trust Center sub-processor list), plus an LLM routing provider added in 2026.

## 3. Known gaps in this documentation
- Real app screens (dashboard, settings, driver app) were not seen; only marketing mock-ups.
- Case studies other than Northern Motor Group, individual blog posts, the other guides, use-case pages, help centre, API docs and status page were not read.
- Rolling-counter values (cost reduction and hours saved) cannot be read from page text.
- Yearly price figures are not shown on the page; "Save 20%" is the only stated figure (the 80% rule in `11-pricing.md` is an inference).
- Colour hex values are approximations.
