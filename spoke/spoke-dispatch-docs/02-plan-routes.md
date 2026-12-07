# Plan routes

- **Path:** `/dispatch/plan-routes`
- **Title:** Dispatch | Route optimization for couriers
- **Header label (eyebrow):** PLAN ROUTES

---

## Part 1 — Content and features

### Hero
- **H1:** Slow routes cost more than just time
- **Sub-copy:** efficient routes keep deliveries on time, drivers on task and the business on track.
- **Visual:** dashboard in map view. "Tuesday deliveries", "Queens depot / Tuesday, Mar 11", **Routes (5)** and **Settings** tabs, and the **Optimization preferences** card, set to **Maximize efficiency** ("total time to complete all stops will be as short as possible"). A *Drivers / Route settings* list shows start time and start address per driver (e.g. "Starts at 08:00 at 67 Myrtle Ave"). A stop drawer shows an example Pickup stop: duration 3 min, window 08:00 to 09:00, note "Collect from the corner shop".

### Stat band (animated)
Two rolling-digit counters: **% drop in operational costs** and **hrs saved per week in planning**. The digits animate like an odometer, so the final numbers were not readable in page text.

### Testimonial
Founder of a Canadian courier (KW Delivery) says Spoke took them from about 50 orders a day to 550 as they added last-mile work.

### Section: ROUTE PLANNING — "Plan your day in minutes and spot problems fast"
Copy: no more manual planning or chasing missing info; import hundreds of stops, detect address errors, see all routes in one place.

**Three ways to bring stops in** (chips): Upload via spreadsheets · Sync with our API · Connect with Shopify.

**Stops table (the spreadsheet-style import):** columns Address line, Note, Type (Delivery or Pickup), Stop (duration in minutes), Barcode ID, Arrival time (window), City. Nine sample rows (Hoe Ave, Park Ave, Minford Pl, E 171st St, W 162nd St, River Ave, E 183rd St, Madison Ave, Crescent St) with notes like "Call first", "Gate code 237", "Buzz unit 304".

**Drivers can upload stops:** permissions let drivers add stops by search, voice or scanning labels and barcodes (phone shown with "Speak address", language selector English (US)).

**Clients can upload orders:** Spoke Connect lets clients add ready-to-ship orders and track status live. Orders table with Address, Order ID, Recipient, Updated at; tabs All orders / Scheduled / In progress / Delivered / Failed; badges POD and ETA.

**Delivery services:** define services and attach them to stops so dispatchers and drivers see what is urgent; export performance by service. Example services:
| Service | Badge | Rule | Price |
|---|---|---|---|
| Express Delivery | 8H | Same day, cutoff 11:00 AM | $12 |
| Next Day Delivery | 24H | By next day, cutoff 4:00 PM | $10 |
| Standard Delivery | 72H | In 3 days, cutoff 4:00 PM | $8 |

### Features implied (for a clone)
Route optimisation objective (maximise efficiency), per-driver start time and start location, stop type (pickup/delivery), stop duration, time windows, notes, barcode IDs, address validation on import, spreadsheet / API / Shopify import, driver and client upload permissions, custom delivery services with cutoff and price.

---

## Part 2 — Front-end look

- Eyebrow label (uppercase, small, muted blue-grey) above a large bold H1, then a wide product screenshot.
- Alternating sections: heading plus one sentence of copy on one side; a cropped product UI on the other. On narrow screens: copy then UI, stacked.
- Pills/chips for the three import methods; a numbered map pin set (1 to 43) as decorative background in the counter band.
- Colours and type as in `16-design-system.md`.
