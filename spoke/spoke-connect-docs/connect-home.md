# Connect — Home page

- **URL:** https://spoke.com/connect
- **Page title:** Connect | Same-day local delivery by trusted couriers
- **Product:** Spoke Connect, a marketplace that links retailers with local couriers. Spoke is the company behind it.

---

## Part 1 — Information and features

### Announcement bar (top of this page and How it works)
"Now delivering in the Greater Toronto Area." with a **Learn more** link to the Toronto page.

### Header
- Connect logo (links to /connect)
- Menu with: **Toronto** (/connect/locations/toronto) and **How it works** (/connect/how-it-works)
- **Get started** button (opens the Get started dialog, see `get-started-flow.md`)

### Hero
- **Headline:** Same-day local delivery by trusted couriers
- **Sub-copy:** Discover trusted local couriers, manage your orders, and track deliveries from store to door.
- **Buttons:** Delivery in Toronto (primary), Join the waitlist (secondary). Both open dialogs, not new pages.
- Large photo of a ceramics-studio owner (a small-business retailer).

### "Why Connect?" section
Headline: *Offering local delivery is harder than it should be.* Three problem/solution blocks, each with a UI illustration:

1. **Finding couriers.** Reliable couriers are hard to find; Connect links you with premium couriers in your area. Illustration: a merchant card (Emma Rose Studio, handmade ceramics in Toronto) and a courier card (Flash Couriers, same-day delivery, $4.00 per delivery) with feature chips: POD, Live tracking, Fragile handling, ID verification, Cash on delivery.
2. **Setup time.** Getting running can take weeks. Add orders automatically and submit them in minutes. Illustration: an orders table (Order, Customer, Tags) with sample orders #8 to #13 and tags Urgent, Fragile, Cash on delivery.
3. **Visibility.** Visibility is limited once things are in motion. Get real-time updates, proof of delivery and driver tracking. Illustration: a "Delivered to recipient" card with timestamp and a captured signature.

### Feature 1 — Choose a courier ("Search")
**Choose a trusted courier for your deliveries.** See each courier's price, cut-off and expected delivery date to find the best fit.
- **Find new couriers:** search new couriers, sign and start fulfilling with them.
- **Sort by** Estimated price.
- Sample courier cards:

| Courier | Tagline | Rating | Min. turnaround | Price |
|---|---|---|---|---|
| Flash Couriers | Fast and precise delivery | 4.8 | Same day | $8.00 per parcel |
| VelociPath | On-time delivery | 4.5 | 1–2 days | $8.56 per parcel |
| ParcelDrop | Swift, secure, and on target | 4.5 | 1–2 days | $9.11 per parcel |

### Feature 2 — Book
**Add orders from your existing workflow.** Import from a Shopify store, upload a spreadsheet, or type orders manually. Then print and attach labels and wait for the courier.
- Illustration: "Create delivery job" panel with a **Submit to courier** button, parcels (5), total weight (12.8 kg), due date (Jul 26), and orders ORD-588, ORD-587, ORD-586 with service levels Express (24 hr) and Standard (48 hr).

### Feature 3 — Track
**Never lose track of your orders.** Order status, proof-of-delivery photos and signatures, and automatic refunds for failed or late deliveries.
- Illustration: Order #456, status Delivered, address 898 Plum Street, due Jul 29. Tabs: **Details** and **Activity**. Timeline: Order loaded into vehicle (7:45 AM, Jul 28), Driver out for delivery (8:00 AM), ETA window 11:00–11:30 AM, Delivered to recipient (11:20 AM, Jul 29).

### Closing CTA
**Now delivering across Toronto and the GTA.** Buttons: Delivery in the GTA, Join the waitlist.

### Footer
See `footer.md`.

---

## Part 2 — Front-end look

- **Layout:** single column on a narrow viewport, with generous white space, centred sections and rounded cards. At the browser width tested (about 765 px) the header collapses to a **hamburger menu** plus a "Get started" pill.
- **Typography:** TT Commons Pro, with system fonts as fallback. The H1 is about 40 px, weight about 680, in near-black navy, with the first line ("Same-day local delivery") in vivid indigo/violet.
- **Colours:** near-black navy for text and primary buttons (a subtle vertical gradient on the buttons); vivid indigo/violet accent (roughly #4F46E5); pale lavender announcement bar; light grey secondary buttons; white page that fades into very pale tints behind images.
- **Buttons:** 10 px corner radius. Primary is dark navy with white text; secondary is translucent grey with dark text.
- **Imagery:** real photographs of small-business owners (rounded corners), alongside product UI mock-ups (cards, tables, timeline) that act as illustrations.
- **Dialogs:** white rounded card centred over a blurred, dimmed page.
- **Closing section:** full-width dark navy band with the hexagon "chevron" logo, a white headline and two buttons (white and dark-translucent), followed by the footer on the same dark background.
- **Logo:** hexagon with a chevron in indigo gradient, wordmark "Connect".
- **Source of colour values:** read from the live page's computed styles. The hex values are approximations of the colours the browser reported.
