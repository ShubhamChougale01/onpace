# Client Confirmation Checklist — onpace Website

Date: 2026-12-06
Purpose: decisions and assets we need from the client before and during the build. Each item has our **suggested default**, so the client can reply "agreed" or change it.

Legend: 🔴 blocks the start of work · 🟡 needed before the module it belongs to · 🟢 can be decided later

---

## A. Brand, theme and logo (needed for the frontend)

| # | Item | What we need | Our suggestion | Priority |
|---|---|---|---|---|
| A1 | **Brand name and spelling** | Confirm "onpace" (you wrote "onbase" in places) and the legal name for the footer | onpace | 🔴 |
| A2 | **Logo** | Existing logo files (SVG preferred, plus PNG), light and dark versions, clear-space rules | If none exists, we design a wordmark and glyph as part of the style tile | 🔴 |
| A3 | **Theme / colour direction** | Pick one of three options (below) or share brand colours | **A: Midnight Route** | 🔴 |
| A4 | **Tagline** | Short line under the logo and in the hero, if any | We draft 3 options | 🟡 |
| A5 | **Fonts** | Any brand fonts, otherwise we use open fonts | Inter or Plus Jakarta Sans + a bold display face | 🟢 |
| A6 | **Dark mode** | Confirm a light/dark toggle is wanted | Yes (already in scope) | 🟢 |
| A7 | **Photography and imagery** | Own photos (vehicles, warehouse, team) or abstract placeholders | Abstract placeholders for the demo; swap later | 🟡 |
| A8 | **Favicon and social share image** | Provided or designed by us | We design from the logo | 🟢 |

**Theme options (A3)**

| Option | Mood | Base | Primary | Accent |
|---|---|---|---|---|
| A. Midnight Route | Premium, trustworthy | Navy `#0B1F3A` | Blue `#1D6BFF` | Orange `#FF6B1A` |
| B. Forest Freight | Calm, sustainable, Canadian | Green `#0F3D2E` | Teal `#12A594` | Amber `#F5A524` |
| C. Graphite Signal | Modern, techy | Graphite `#14161A` | Violet `#6D4AFF` | Lime `#B7F34A` |

---

## B. Project goal and relationship to the reference site

| # | Item | Question | Our suggestion | Priority |
|---|---|---|---|---|
| B1 | **Purpose** | Is this a demo/pitch only, or will it go live as a real business site? | Demo/pitch (current plan) | 🔴 |
| B2 | **Reference site** | Confirm we rebrand fully and do **not** reuse the reference company's name, logo, text, phone or address | Full rebrand, original copy | 🔴 |
| B3 | **Company profile** | Is onpace a Canadian 3PL/courier? Real or fictional HQ, phone, email, stats? | Canadian 3PL/courier, fictional contact details until real ones are supplied | 🔴 |
| B4 | **Real contact details** | If real: address, phone, email, social links, map location | Placeholders such as `hello@onpace.example` | 🟡 |
| B5 | **Company facts** | Year founded, fleet size, coverage areas, awards, timeline | Illustrative values, clearly marked as demo | 🟡 |

---

## C. Scope and pages

| # | Item | Question | Our suggestion | Priority |
|---|---|---|---|---|
| C1 | **Page list** | Approve ~37 pages (all reference pages except test/duplicate leftovers) | Approved as in the plan | 🔴 |
| C2 | **Service list** | Keep the same 4 primary + 7 "for your need" + 8 industry services, or rename/add/remove? | Same structure, renamed copy | 🟡 |
| C3 | **Seasonal landing pages** | Keep Flower and Christmas Tree Delivery (Toronto)? | Keep as landing-page examples | 🟢 |
| C4 | **Cart / Checkout / My Account** | Needed at all? | Demo shells, clearly labelled | 🟢 |
| C5 | **Languages** | English only, or French as well? | English only (French out of scope) | 🟡 |
| C6 | **Blog** | Number of sample posts and topics | 5 original posts | 🟢 |
| C7 | **Policies** | Who supplies Privacy, Terms, Data Security, Accessibility Plan text? | We write demo copy; client replaces with legal text | 🟡 |
| C8 | **Downloads** | Corporate Responsibility documents (supplier diversity, code of conduct) | Placeholder PDFs | 🟢 |
| C9 | **"Trusted by" logos** | Real client logos with permission, or fictional marks | Fictional marks | 🟢 |

---

## D. Functionality (suggested development)

| # | Feature | Question | Our suggestion | Priority |
|---|---|---|---|---|
| D1 | **Quote form** | Fields: name, moving from, email, moving to, message. Add or change fields? | As listed | 🟡 |
| D2 | **Email delivery** | Should form submissions be emailed? To which addresses? | Stored and viewable in admin; email left as an optional setting | 🟡 |
| D3 | **Request a Freight form** | Fields wanted (pickup, drop-off, weight, service, notes) | Working form with those fields | 🟡 |
| D4 | **Customer Login** | Link to an external TMS, or a mock portal inside the site? | Mock portal with demo data | 🔴 |
| D5 | **Track Your Order** | Same question; if external, need the tracking URL | Mock lookup with sample timeline | 🔴 |
| D6 | **Careers and jobs** | Static page or live job listings managed in admin? | Jobs managed in admin, 3 samples | 🟡 |
| D7 | **Admin area** | Who needs access, and what should they manage (submissions, blog, jobs)? | One demo admin; submissions, blog and jobs only | 🟡 |
| D8 | **Cookie banner / analytics** | Is analytics (e.g. GA) wanted? | Banner UI only, no analytics | 🟢 |
| D9 | **Live chat, payments, SMS** | Any wanted? | Not included | 🟢 |
| D10 | **Accessibility target** | Confirm WCAG AA / AODA compliance | Yes | 🟢 |

---

## E. Technology, hosting and budget

> **Mismatch to resolve:** the existing quote and invoice in this folder assume a **WordPress** build (Elementor, WPForms, Slider Revolution). The agreed build plan uses **React + FastAPI + SQLite**. The client must confirm which they are paying for, and we then update the quote.

| # | Item | Question | Our suggestion | Priority |
|---|---|---|---|---|
| E1 | **Platform** | WordPress (as quoted) or custom React + FastAPI (as planned)? | Custom stack for the demo | 🔴 |
| E2 | **Quote and invoice** | Re-issue after E1; licence lines (Elementor, WPForms, Slider Revolution) may drop out | Re-issue once E1 is answered | 🔴 |
| E3 | **Hosting** | Who hosts, which provider, and who pays? | Docker Compose demo locally; production host decided later | 🟡 |
| E4 | **Domain** | Which domain (e.g. getonbase.com / useonbase.ca) and who registers it? | Client-owned | 🟡 |
| E5 | **Business email** | Zoho Mail or Google Workspace? How many users? | Decide at launch | 🟢 |
| E6 | **Email/SMS provider** | Is the ₹15,000 line yearly or one-time? Which provider? | Confirm; not needed for the demo | 🟢 |
| E7 | **Buffer line** | The ₹60,000 buffer looks like a typo (normally ~₹1,000 per month) | Confirm the amount | 🟢 |
| E8 | **Customer portal backend** | Is a real portal needed (adds ₹5,490+/month)? | No, mock only | 🟡 |
| E9 | **Tax details** | GST rate and invoicing entity | Client to confirm | 🟢 |

---

## F. Timeline, review and handover

| # | Item | Question | Our suggestion | Priority |
|---|---|---|---|---|
| F1 | **Deadline** | Demo or launch date | Share date; we plan backwards | 🔴 |
| F2 | **Review checkpoints** | Who approves brand, pages, and final? | Brand gate first, then a review after pages | 🟡 |
| F3 | **Single point of contact** | Name and email for approvals | Client to share | 🟡 |
| F4 | **Content ownership** | Client supplies final copy, or we write and they review? | We write; client reviews | 🟡 |
| F5 | **Handover** | Source code, README, admin credentials, training session | All included | 🟢 |
| F6 | **After launch** | Support or maintenance period | Client to decide | 🟢 |

---

## Assets to collect from the client

- [ ] Logo files (SVG/PNG, light and dark)
- [ ] Brand colours and fonts, if any
- [ ] Photos or video (vehicles, warehouse, team)
- [ ] Real contact details (address, phone, email, social links)
- [ ] Company facts (founded year, stats, awards, coverage areas)
- [ ] Legal and policy text, if they have it
- [ ] Preferred domain name
- [ ] Approver name and email

## Blocking items summary (answer these first)

1. **A1** brand name spelling
2. **A2 / A3** logo and theme choice
3. **B1** demo only or live site
4. **B2 / B3** full rebrand and company profile
5. **C1** page list approval
6. **D4 / D5** mock or external login and tracking
7. **E1 / E2** WordPress or custom stack, then re-issue the quote
8. **F1** deadline
