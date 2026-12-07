# Front-end design system (Route Planner marketing site)

**(measured)** = read from computed styles at a 765 px wide viewport. **(approx.)** = colour converted by eye from the browser's Lab values. **(inferred)** = from screenshots only.

## Typography
| Token | Value |
|---|---|
| Font | **TT Commons Pro**, then `-apple-system` and system sans (measured). Commercial font; a clone needs a licence or a substitute such as Inter or Figtree. |
| H1 | **66 px / 68 px**, weight 680 (measured; hero) |
| H2 | 40 px / 44 px, weight 680 (measured) |
| H3 | 26 px / 30 px, weight 680 (measured) |
| Body | 16 px / 24 px, weight 400 (measured) |
| Buttons | 16 px (header) or 18 px (sections), weight 500 (measured) |
| Pricing price figure | very large bold number with a smaller grey "/month" (inferred from screenshot) |

## Colour
| Role | Value |
|---|---|
| Headings and text | near-black navy, about **#0E1624** (approx.) |
| Page background | white, with a pale **sky-blue gradient** behind the hero (screenshot) |
| Primary action | gradient from about **#2F6BEA** to **#1F50CF**, white text (gradient measured; same as Dispatch) |
| Highlighted plan card | light periwinkle blue, about #D3E0FF (inferred) |
| Plan card, other | light grey, about #F3F5F9 (inferred) |
| Included feature icon | blue check; excluded feature: grey X and greyed text (screenshot) |
| Stars | blue (screenshot) |
| Muted text | slate grey (inferred) |

## Shape and spacing
- Buttons: **10 px radius** (measured). Header button padding 4×12 px, section button 8×14 px (measured).
- Cards: large radius (about 20–28 px, inferred from screenshots), soft fills rather than borders.
- Generous vertical spacing; single centred column on narrow screens; sections separated by large gaps.

## Components inventory
| Component | Where | Notes |
|---|---|---|
| Minimal header | all | logo + one **Install app** button; no menu |
| Hero with 3-phone composite | home | sky-blue gradient background |
| Stats trio | home | large figure + caption (10M+, 1.5B+, 2M+) |
| Feature block (H3 + sentence + illustration) | home | 9 items |
| Testimonial (quote, name, role) | home, pricing | pricing version has five blue stars |
| Country selector | pricing | pill dropdown with flag |
| Plan card ×3 | pricing | highlighted / grey / full-width |
| Check / cross feature list | pricing | blue check, grey X |
| FAQ accordion | pricing | square outlined +/− button, divider lines |
| Install band | home, pricing | heading + button + platform line |
| QR card + store badges | download | |
| Changelog feed | product updates | date, title, body, help-article button |
| Help-centre template | support | search + collection cards |
| Footer (3 columns) | all | Product, Company, Find us |

## Imagery
Only product UI in phone frames (iPhone-style outlines) and map visuals of Manhattan; no photographs.

## Accessibility and behaviour
- FAQ items are real buttons (expandable sections).
- Structured data (Product, Breadcrumb, FAQ) on pricing.
- Install buttons all point to one install URL; the download page offers a QR code for desktop visitors.
