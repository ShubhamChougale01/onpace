# Pricing

- **Path:** `/dispatch/pricing`
- **Title:** Dispatch | Pricing
- **Model:** subscription plans that include a number of **stops per month**, with a per-stop fee beyond the allowance.

---

## Part 1 — Content and features

- **H1:** Plans that grow with your delivery business
- **Billing toggle:** **Monthly | Yearly** with a "Save 20%" badge (the toggle appears twice in the page text, likely one for desktop and one for mobile).
- **Stops calculator:** "How many stops per month do you need?" A slider from **0 to 1M** with marks at 1K, 10K, 100K, 250K and a **Reset to 0 stops** link and **Use calculator** button. The plan cards below recalculate: Base price, Cost of extra stops (extra stops × per-stop rate), Total per month.

### Plans (monthly billing figures)
| Plan | Base | Stops included | Extra stop fee | Tagline | Includes |
|---|---|---|---|---|---|
| **Starter** | $125 / month | 1,000 | $0.04 each | Everything you need to run an efficient delivery operation | Route optimisation, Tracking, Basic proof of delivery. "Best for couriers" |
| **Premium** | $200 / month | 2,000 | $0.06 each | Full control over your delivery experience | Everything in Starter plus: Custom delivery data, Branded delivery experience, Advanced proof of delivery |
| **Expert** | $1,000 / month | 12,000 | $0.07 each | Built for complex, high-volume operations | Everything in Premium plus: Dedicated onboarding, Advanced delivery controls, Long-term data retention |

- Each plan card has a **Start free trial** button (14-day free trial per Terms).
- Each card shows a breakdown block: "Base price $X · Includes N stops", "Cost of extra stops · 0 extra stops × $rate", "Total per month".
- **Enterprise:** "Looking for SLAs or Enterprise plans?" with a **Get in touch** link.
- The page does not show the yearly price figures in the page text (only "Save 20%").

---

## Part 2 — Front-end look
- Three plan cards (stacked in the narrow view I used; side by side on desktop is inferred), each with a name, one-line description, a large price with "per month, billed monthly", the breakdown block, a full-width button and a checklist.
- A toggle and a slider above the cards drive the numbers (client-side calculation). The slider has a tick scale.
- Same typography and blue primary buttons as the rest of the site.

## Clone notes
Monthly pricing is a pure function of plan and stop count: `total = base + max(0, stops − included) × extraRate`, matching the breakdown shown on each card. The page only says "Save 20%" for yearly billing and shows no yearly figures, so how the discount is applied (for example 20% off the monthly total) is an assumption to confirm.
