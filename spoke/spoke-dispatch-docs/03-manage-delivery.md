# Manage delivery

- **Path:** `/dispatch/manage-delivery`
- **Title:** Dispatch | Real-time delivery tracking
- **Eyebrow:** MANAGE DELIVERY

---

## Part 1 — Content and features

### Hero
- **H1:** Track live activity and resolve issues
- **Sub-copy:** manage your team, routes and disputes in real time; use live feedback to increase successful stops.
- **Visual:** dashboard "Wednesday deliveries / Bronx depot / Wednesday, Mar 12". Driver rows under **Started (2)** with progress (4/64, 4/72, 10/52), "Next due 2 mins ago", finish time, miles; each with the next stop address and ETA. Buttons **Add or find stops** and **Create new route**; "Map view", "Today".

### Stat band and testimonial
Same animated counters as on the other feature pages (% cost reduction, hours saved weekly). Testimonial from the founder of a Canadian courier (Shoot Delivery) praising how intuitive the driver app is.

### Section: TRACK — "Monitor activity in real time"
Seven sub-features, each with its own mini-illustration:
1. **Live driver tracking:** bird's-eye map of all activity, zoom to a driver, route or stop. Map markers show driver and "Done 8/72".
2. **Dynamic ETAs:** up-to-the-minute arrival times for dispatchers and recipients that update as the route progresses.
3. **Delivery windows and risk status:** stop card showing arrival window, driver ETA and status chips **At risk** or **On time**, plus "Customer's ETA" window.
4. **Visibility for clients:** invite stakeholders to Spoke Connect or give read-only account access; order list with status and ETA.
5. **Shared stop notes:** drivers and dispatchers view and add notes to a stop (e.g. "Deliver to the side entrance").
6. **Barcode scanning at delivery:** scan the package barcode on arrival to make sure the right item goes to the right address.
7. **Recipient experience:** automatic notifications and step-by-step package tracking; link "More on recipient experience" to `/dispatch/delight-recipients`.

### Features implied (for a clone)
Live driver location, per-route progress counters, dynamic ETAs, risk flags (late versus on time), delivery windows, stop notes (shared), barcode scan at delivery, client read-only access, re-assignment of stops during a route, dispute resolution via proof of delivery.

---

## Part 2 — Front-end look

- Same structure as `02-plan-routes.md`: eyebrow, H1, big screenshot, counter band, testimonial, then a series of short feature blocks (bold lead sentence plus one or two lines of grey body text) beside small UI crops.
- Map crops use light grey roads with coloured polylines per driver and numbered circular stop pins.
- Status chips ("At risk", "On time", "In progress") appear as small labelled pills; their exact colours were not measured.
