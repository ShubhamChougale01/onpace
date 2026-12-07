# Pricing

- **URL:** https://spoke.com/route-planner/pricing
- **Title:** Route Planner | Pricing
- **Model:** monthly subscription for drivers, billed through the **Apple App Store or Google Play**. There is a free tier limited by stops per route.
- **Important:** prices shown were for **United States**. A country selector lists 30 countries; I did not check whether prices change by country.

---

## Part 1 — Content and features

### Header block
- **H1:** Plans for every route
- **Country selector:** dropdown with flag icon and chevron, showing "United States". Countries offered: Argentina, Australia, Austria, Belgium, Brazil, Canada, Chile, Colombia, France, Germany, Greece, Hungary, Ireland, Israel, Italy, Malaysia, Mexico, Netherlands, New Zealand, Peru, Poland, Portugal, Romania, Singapore, South Africa, Spain, Türkiye, United Kingdom, United States, Uruguay.

### Plans (US)
| Plan | Price | Stops | Route optimisation | Built-in Google navigation | Spreadsheet import | Add stops by voice or camera | Specify arrival time windows | Locate packages |
|---|---|---|---|---|---|---|---|---|
| **Free** | $0 / month | Max **10 stops per route** (unlimited routes) | not itemised | not itemised | not itemised | not itemised | not itemised | not itemised |
| **Lite** | **$9.99** / month | Unlimited stops per route | yes | yes | **no** | **no** | **no** | **no** |
| **Standard** | **$19.99** / month | Unlimited stops per route | yes | yes | yes | yes | yes | yes |

*Note:* the Free card only says "Try the full routing experience for free on routes up to 10 stops" and does not show the feature list; the FAQ says the free plan gives "unlimited access to all features" with the 10-stop cap. The Lite and Standard checklists were confirmed from a screenshot (blue check = included, grey cross = not included). The page text lists the same six features for both paid plans, so only the icons show the difference.

### Layout of the plan cards
Standard (highlighted, light-blue fill) and Lite (light-grey fill) are shown first, side by side on wide screens; **Free** is a full-width grey card below them (in the narrow view they stack).

### Testimonial (5-star)
Five blue stars, then a quote from a delivery driver (Michael Ali, Argentina) about upgrading from the free plan and recouping the cost by adding more stops.

### FAQ (accordion, 8 questions; answers paraphrased)
| Question | Answer in short |
|---|---|
| Can I cancel anytime? | Yes, through the App Store or Google Play account used to subscribe; monthly, no contract, no penalty. |
| Is there a free version? | Yes: all features, routes up to 10 stops. |
| Will it work in my language/country? | Yes wherever Google Maps works (location data is from Google Maps); uses the phone language if supported, otherwise US English. |
| Which platforms? | iOS and Android; works with Android Auto and CarPlay. |
| How many routes/stops? Can I choose the order? | Paid plans: unlimited stops and routes. Free: unlimited routes, up to 10 stops each. The app computes an optimal order, and you can customise it before and during the route: cluster stops to attempt together, make an urgent stop next, force stops to the start or end, add/edit stops mid-route and re-optimise, or skip optimisation and keep your order. |
| Does it work offline? | Yes if the route is created and saved on the device first; live traffic and map updates need a connection. |
| Which navigation apps? | The built-in navigation is powered by Google Maps; you can switch settings to Apple Maps, Waze, HERE WeGo or Sygic Maps depending on device. |
| Difference between Route Planner and Dispatch? | Route Planner is the mobile app for individual drivers. Dispatch is a web dashboard for dispatchers plus a driver app for their team, for larger teams, with live tracking, dynamic recipient updates, proof of delivery and client updates. |

### Closing band
"The #1 route planner for delivery drivers", **Install app**, "Available for iOS and Android".

---

## Part 2 — Front-end look

- **H1:** very large and bold, centred ("Plans for every route").
- **Country selector:** a rounded pill/dropdown (white, thin border, flag, "United States", chevron), centred under the H1.
- **Plan cards:** large rounded rectangles. **Standard** has a light periwinkle-blue fill; **Lite** a light grey fill with the unavailable features greyed out and marked with a **grey X**; included features use a **blue check**. Plan name small, **price large** with "/month" in smaller grey text, then a bold "Unlimited stops per route." line, a thin divider, then the checklist. **Free** is a full-width grey card with a divider and one explanatory line.
- **Testimonial:** five blue filled stars in a row, quote in large bold text, name and role in grey below, centred.
- **FAQ:** section heading "Frequently asked questions", then rows separated by thin lines; each question is a medium-weight line with a **square outlined plus button** on the right that turns into a minus when open; answers appear below in lighter grey text, with links underlined.
- **Header:** logo and **Install app** only; stays at the top when scrolling.
- **Colour:** blue accent, grey surfaces, near-black headings; same gradient button as the home page.

## Clone notes
- Pricing is static per country; plan feature flags are a simple matrix (see table).
- FAQ is an accessible accordion; the same text is also exposed as FAQ structured data for search engines.
- Subscriptions are bought inside the apps (App Store or Google Play), not on the website; the website only advertises prices and sends visitors to the install page.
