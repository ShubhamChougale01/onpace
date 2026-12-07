# Clone guide: Route Planner

> Scope: the **marketing site** is documented fully (five page types). The **mobile app itself** was not installed or inspected, so the model of the app below is **inferred** from the marketing mock-ups, the pricing page and the changelog.

## 1. Marketing site to build

### Routes
```
/route-planner                    home
/route-planner/download           QR + store badges
/route-planner/pricing            plans + FAQ
/route-planner/product-updates    changelog
/route-planner/product-updates/:slug   entry detail (assumed, not opened)
help site (separate)              collections → articles + search
/careers /terms /privacy          shared company pages
```

### Templates
1. **Home:** 3-phone hero, stats trio, 9 feature blocks, two testimonials, install band.
2. **Pricing:** country select, three plan cards, testimonial, FAQ accordion, install band.
3. **Download:** QR code card with store badges.
4. **Changelog:** dated feed with "Read help article" buttons.
5. **Help centre:** search plus collection cards (use a hosted help-centre tool).

### Build order
1. Tokens (see `06-design-system.md`), header (logo plus Install app) and footer.
2. Home page, then Pricing, Download, Changelog.
3. Wire **Install app** to a smart link that opens the App Store or Google Play based on device (the original uses one install URL).
4. Put FAQ content in structured data.

## 2. The app (inferred)

### Value proposition
Free (limited) and paid mobile app for **independent drivers**: build a route from a list of addresses, optimise the order, navigate with Google Maps, track stops delivered or failed.

### Plans and gating (from pricing)
| Plan | Price (US) | Stops per route | Spreadsheet import | Voice/camera stops | Arrival time windows | Locate packages |
|---|---|---|---|---|---|---|
| Free | $0 | max 10 | not itemised | not itemised | not itemised | not itemised |
| Lite | $9.99 | unlimited | no | no | no | no |
| Standard | $19.99 | unlimited | yes | yes | yes | yes |

Billing is by App Store or Google Play subscription; the website does not take payment.

### Entities
| Entity | Fields seen |
|---|---|
| **Route** | stops, optimisation on/off, finish ETA, total distance, total duration, start state, saved offline copy |
| **Stop** | address (validated; flagged if suspicious; corrected format remembered), stop number, **stop type**, notes (e.g. gate code), stop ID / reference number, arrival time window, time at stop, package size/type tags (Small, Bag), vehicle-load location label, status (Delivered, Failed), ETA, attempt time, group/cluster, priority (next, start, end) |
| **Stop type** | custom name, colour, delivery or pickup, order in route, arrival time, time at stop |
| **Subscription** | plan, platform store, country |
| **Settings** | language, navigation app (Google Maps, Apple Maps, Waze, HERE WeGo, Sygic), battery saver mode |

### Core flows
1. **Add stops:** search, spreadsheet import, voice (read a list aloud), camera (scan addresses or labels), scan or import a **manifest** (image, PDF, photo of a list).
2. **Optimise:** auto-order, then refine: cluster groups, make a stop next, force to start or end, draw around stops on the touch screen, bulk-select and edit, re-optimise mid-route, or skip optimisation.
3. **Drive:** Google Maps turn-by-turn with live traffic and incident reporting; Android Auto and CarPlay; offline if the route is saved first.
4. **Deliver:** mark **Delivered** or **Failed**, view stop details (address, ETA, notes) on the map.
5. **Upgrade:** buy a plan in the app.

### Third parties named
Google Maps (data and navigation), Apple Maps, Waze, HERE WeGo, Sygic (alternative nav), App Store, Google Play, Android Auto, CarPlay.

## 3. Differences from Dispatch (so you do not mix them up)
- Route Planner: one driver, mobile only, **consumer-style subscription via app stores**, minimal marketing site with one CTA.
- Dispatch: dispatcher web dashboard + driver app for a team; sold with a free trial and per-stop pricing; multi-page marketing site with a mega-menu.

## 4. Known gaps
- App screens were not seen beyond the marketing mock-ups.
- Pricing outside the US was not checked; Free-plan features are not itemised on the page.
- Older changelog entries, individual help articles, and `rp.spoke.com/download` were not opened.
- Colours are approximations.
