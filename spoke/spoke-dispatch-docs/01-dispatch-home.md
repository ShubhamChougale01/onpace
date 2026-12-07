# Dispatch home

- **Path:** `/dispatch`
- **Title:** Dispatch | Last mile delivery management software
- **Purpose:** landing page that sells Dispatch to courier companies and drives a free-trial signup.

---

## Part 1 — Content and features

### 1. Hero
- **H1:** Last mile management for modern couriers
- **Sub-copy:** four product surfaces named and underlined: **dispatcher dashboard**, **driver app**, **client portal**, **delivery tracker**, then "All in one."
- **Inline signup form:** one field, *Your work email*, plus **Get started** (blue). Small grey line beneath: *14-day free trial • Onboard in 5 minutes*.
- **Hero visual:** large product screenshot in a white window frame with a map and routes. Left panel is a "Thursday deliveries" routes list: Routes (4) and Settings tabs, "Search stops in all routes", and driver cards grouped into **Started (1)** and **Finished (4)**. Each driver card: name, time window, stops completed (e.g. 33/42), distance (32 mi). One expanded stop: "992 Trinity Ave, Queens", "2 packages. Fragile contents", priority tag **First**, window 9:00 to 10:00 AM, ETA 9:41. The map shows colour-coded route polylines per driver. A phone overlaps the right edge showing the same stop with **Failed** and **Delivered** buttons.

### 2. Product tour (stacked screenshots)
- **Dashboard in map view:** "Today", "Sep 20 Routes", **Create new route**.
- **Orders table** for a client ("GlassWork orders"): tabs All orders / Scheduled / In progress / Delivered / Failed; **Add or import stops**; columns Address, Recipient; row badges Pickup, ETA, "2 packages", "No POD"; pagination "1–8 of 160".
- **Recipient notification card:** "Delivery successful · 9:41 AM", "Your order was delivered", Recipient, From (GlassWork, Inc.), Address.

### 3. Testimonials (two-column)
- A UK company owner: Spoke saves time and gives a professional delivery-notification service.
- An environmental-services customer (USA): coordinating routes across 400+ locations would not have been possible without Spoke.

### 4. "WHY SPOKE?" — A complete solution for last mile management
Four audience tiles (each links to its audience page):
| Tile | Message |
|---|---|
| **Clients** | Retailers upload orders and track delivery progress through **Spoke Connect** (link to client portal) |
| **Dispatchers** | Optimise routes for drivers in one click on the dispatcher dashboard |
| **Drivers** | Navigate, deliver efficiently and collect proof of delivery with the driver app |
| **Recipients** | Track orders, add notes, contact the client through the tracking page |

### 5. "Last mile management for courier companies"
Feature cards linking to: Plan routes, Manage delivery, Delight recipients, Improve operations, and a customer story (Northern Motor Group).

### 6. Closing CTA and footer
GET STARTED band with **Try for free** and **Talk to sales**, then the footer (see `00-sitemap-and-navigation.md`).

### Four product surfaces (the mental model to clone)
1. **Dispatcher dashboard** (web): routes, drivers, stops, map, orders, analytics.
2. **Driver app** (iOS and Android): route, navigation, proof of delivery, barcode scan.
3. **Client portal** (Spoke Connect): retailers upload orders, see status and proof of delivery.
4. **Delivery tracker** (recipient tracking page plus SMS and email notifications).

---

## Part 2 — Front-end look and strategy

- **Page rhythm:** hero, huge product screenshot, social proof, audience tiles, feature cards, CTA band, footer. Single centred column on mobile, wide screenshots bleeding to a rounded frame.
- **Typography:** TT Commons Pro. H1 40 px / 44 px line height, weight 680. H2 32 / 36, weight 680. Body 16 / 24. Large buttons are 18 px weight 500. Eyebrow labels are 14 px uppercase with about 0.7 px letter spacing in muted slate blue.
- **Colour:** body text near-black navy (about #0E1624) on white. Primary buttons use a **blue vertical gradient** (about #2F6BEA at the top to #1F50CF at the bottom), white text, 10 px radius. Input text and underlines use the same blue. Feature tiles use very pale grey (about #F3F4F6) with large 28 px radius.
- **Sign-up form:** a white email input sitting left of the blue button (from the screenshot); the form itself is the hero CTA, so no navigation is needed to start.
- **Imagery:** product screenshots only; no stock photography on Dispatch pages.
- **Interaction:** hamburger on narrow widths. The four product names in the hero sub-copy are underlined. Hover and animation behaviour was not inspected.
- **Strategy:** every section shows real product UI as the argument ("show, don't tell"), then uses audience pages (problem → solution) to convert specific roles.
