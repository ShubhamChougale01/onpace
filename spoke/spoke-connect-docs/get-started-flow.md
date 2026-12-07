# Get started flow, signup and waitlist

Covers what happens after you click **Get started** (header), **Delivery in Toronto / Get started in Toronto**, or **Join the waitlist / Delivery in the GTA**.

> **Limit of this review:** the actual Connect app (dashboard, orders, courier marketplace) sits behind login at connect.spoke.com. I did not create an account or submit any form. The in-app features listed below come from what the public pages and the signup page say and show, not from using the app.

---

## Part 1 — Information and features

### Step 1 — "Get started" dialog
URL while open: `https://spoke.com/connect?open=true&step='choose'`

Two options:

| Option | Subtitle | What it does |
|---|---|---|
| I'm in the Greater Toronto Area | Create your account | Link that opens https://connect.spoke.com/signup (opened in a new tab) |
| I'm somewhere else | Sign up for early access | Opens the early-access form |

### Step 2a — Signup page (GTA)
URL: https://connect.spoke.com/signup (page title "Spoke Connect")
- Heading: **Create your Spoke Connect account to upload and track orders**
- Fields: **Email\*** and **Password\*** (placeholder "Create a password", with show/hide eye icon)
- Buttons: **Create account**, **Sign up with Google**
- Link: "Already have an account? **Log in**" (https://connect.spoke.com/login)
- Social proof: "Delivering over 1 billion packages a year" and three rating badges (4.8, 4.8, 4.7)
- Right-hand carousel with customer quotes (three slides). Two quotes captured:
  - "I can add orders as soon as they come in, which means they'll be out for delivery sooner."
  - "Any problems with an order, I can immediately check it and make last-minute changes."
- Carousel shows a product screenshot of the **Orders** view: left sidebar, status tabs (**All orders, Draft, In progress, Scheduled, Failed**), "Add filter" and search, a table with address, pickup/ETA/package count/POD status/route columns, and a detail panel showing "Delivered to recipient" with a **signature** and **photos** of proof of delivery.

### Step 2b — Early-access / waitlist form
Opens from "I'm somewhere else" and from every **Join the waitlist** button. URL: `https://spoke.com/connect?open=true`
- Title: **Sign up for early access** — "Fill the form below to sign up for early access"
- Fields: **Email\*** (name@example.com), **Business name\*** (Acme Inc.), **Website** (optional, `https://` prefix)
- Buttons: **Get early access** (disabled until required fields are filled), **Cancel**

### Features of Connect once you are in
These are the capabilities the public pages promise (Connect = marketplace + order management + tracking):

**Courier marketplace**
- Browse local couriers with rating, minimum turnaround, price per parcel and cut-off times
- Sort by estimated price
- Find, sign with, and start fulfilling with new couriers
- Courier capability tags: POD (proof of delivery), live tracking, fragile handling, ID verification, cash on delivery

**Orders**
- Add orders three ways: import from Shopify (connect once, tick orders to import), upload a spreadsheet (one order per row), or enter manually
- Order tags such as Urgent, Fragile, Cash on delivery
- Order statuses seen in the product screenshot: All orders, Draft, In progress, Scheduled, Failed
- Create a delivery job (parcel count, total weight, due date) and **Submit to courier**
- Choose when to send: right now, or a future date and time
- See each service's price and cutoff, then **pay by card** to confirm; the price is shown before anything is charged
- Services shown in the example: Spoke Delivery Network ($4/order, today), Flash Delivery Express Ultra ($12, today), Flash Delivery Express ($8, tomorrow), Flash Delivery Standard ($5, in 3 days)

**Labels and handover**
- Every paid order gets a shipping label with ship-from, ship-to, bundle and a Spoke tracking number. Print it and stick it on the parcel; the courier collects at the set time.

**Tracking**
- Each order shows collected, on its way, or delivered, with a live ETA
- Proof of delivery: photo and signature
- Activity timeline per order
- Automatic refunds for failed or late deliveries
- Delivered orders update on the dashboard automatically

### Front end of the app
Only the signup page and marketing mock-ups were visible. The real dashboard's layout, navigation, and any features not shown there are **not verified**.

---

## Part 2 — Front-end look

- **Dialogs ("Get started", "Early access"):** white rounded card (about 360 px wide) centred over a blurred, dimmed copy of the page. Title at the top, 18 px-ish medium-weight text.
- **Option rows in "Get started":** full-width rounded rows with a title and a smaller subtitle plus a chevron on the right. The Toronto option is dark navy with white text; the "somewhere else" option is light grey.
- **Early-access form:** stacked labelled inputs with rounded borders; the Website field shows a fixed `https://` prefix; the submit button is a full-width grey (disabled) pill that turns dark when active; "Cancel" is a plain text link below.
- **Signup page (connect.spoke.com/signup):** two-column desktop layout. Left: small hexagon logo tile, centred bold heading, form fields, a solid blue **Create account** button, a white outlined **Sign up with Google** button with Google logo, then the trust line and rating badges. Right: a rounded deep-blue panel with a large white quote, three pagination dots, and the Orders screenshot below.
- **Font:** TT Commons.
- **Support widget:** a round blue chat bubble sits in the bottom-right of the page (also referenced in the Privacy page as the way to request data deletion).
