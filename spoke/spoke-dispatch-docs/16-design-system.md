# Front-end design system (Dispatch marketing site)

Values marked **(measured)** were read from the live page's computed styles at a 765 px wide viewport. Values marked **(approx.)** were converted from the browser's Lab colour output to hex by eye. Anything marked **(inferred)** is from screenshots only.

## Typography
| Token | Value |
|---|---|
| Font family | **TT Commons Pro**, then `-apple-system`, system sans-serif (measured). It is a commercial font; a clone needs a licence or a substitute such as Inter or "Figtree". |
| H1 | 40 px / 44 px line height, weight 680 (measured) |
| H2 | 32 px / 36 px, weight 680 (measured) |
| Body | 16 px / 24 px, weight 400 (measured) |
| Button (hero) | 18 px / 28 px, weight 500 (measured) |
| Button (header "Try for free") | 16 px / 24 px, weight 500 (measured) |
| Eyebrow label | 14 px, uppercase, letter-spacing about 0.7 px, muted slate blue (measured); examples: PLAN ROUTES, THE PROBLEM, WHY SPOKE? |
| Headline weight | Variable weight 680 suggests a variable font file. |

## Colour
| Role | Value |
|---|---|
| Text / headings | near-black navy, about **#0E1624** (approx.) |
| Page background | white (measured) |
| Primary action | vertical gradient from about **#2F6BEA** (top, at 10%) to about **#1F50CF** (bottom), white text (approx., gradient measured) |
| Links / input text | the same blue (approx.) |
| Section tile background | very pale grey, about **#F4F5F7** (approx.) |
| Large tile radius | 28 px (measured) |
| Muted label | slate blue-grey, about #6B7A99 (approx.) |
| Chat widget | solid blue circle at bottom right (inferred) |

## Shape and spacing
- Button radius **10 px** (measured). Hero button padding 10 px × 18 px; header button 4 px × 12 px (measured).
- Large content tiles 28 px radius (measured); screenshots sit in a white frame with a soft shadow (inferred).
- Generous vertical rhythm; sections separated by large gaps; screenshots span the full content width.

## Layout
- Mobile-first single column; centred hero. On desktop the audience and feature pages use a two-column alternate layout (inferred from the narrow view stacking).
- Header: logo left, link groups, then Log in and a **Try for free** button right; hamburger on narrow screens.
- Closing band then footer in columns (see `00-sitemap-and-navigation.md`).

## Components inventory
| Component | Used on | Notes |
|---|---|---|
| Header with mega-menu | all | Product menu has 4 items with subtitles and a "What's new" teaser |
| Hero with inline email form | home | single input + button + reassurance line |
| Eyebrow + H1 + sub-copy + 2 CTAs | feature and audience pages | |
| Audience switcher (4 tabs) | audience pages | |
| Stat trio | audience pages, customers | large figure + caption |
| **Rolling-digit counter** | feature pages | animated odometer digits ("% drop in operational costs", "hrs saved per week") |
| Testimonial block | feature pages, home | quote, name • role • country |
| Problem cards (3) / Solution blocks (4) | audience pages | |
| Product screenshot frame | all | dashboard, phone, tables, charts |
| Chips/pills | many | import methods, tabs, status, language, merge fields |
| Tabs | order tables | All orders, Draft, Submitted, Scheduled, In progress, Delivered, Failed |
| Pricing card ×3 + slider + toggle | pricing | |
| Card grid with filters and search | blog, resources | |
| Case-study article template | customers | |
| Timeline (dotted vertical) | clients, recipients, dispatchers | events with times |
| CTA band | all | "GET STARTED / Last mile management for courier companies" with two buttons |
| Footer (7 columns) | all | |
| Chat bubble | all | support widget |
| Bot-check interstitial | all (intermittent) | Cloudflare-style "Performing security verification" |

## Accessibility and other behaviour
- Skip links and screen-reader labels exist on related pages (Trust Center, Careers); keyboard instructions for interactive widgets on Careers.
- Cookie consent for functionality cookies (needed for the support chat).
- Heading anchors: trailing invisible character on legal pages.

## Imagery
- Dispatch pages use only product UI (no stock photos), drawn with realistic data (New York, San Francisco, Bronx, Queens addresses; dates in 2025 and 2026).
