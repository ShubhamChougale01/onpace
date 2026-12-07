# Prompt: Build the Go Logistics website prototype

> Use everything below the line into a new Claude Code session opened in `/Users/shubham/client/Canada/onpace`.

---

## Role & goal
You are a senior front-end engineer and UI designer. Build a **complete, clickable, front-end prototype** of the Go Logistics website (a Canadian 3PL / courier company based in Oakville, ON). It must reproduce **every page and feature** documented in `/Users/shubham/client/Canada/onpace/doc/gologistics-site-pages-and-features.md`. **Read that file fully first** and treat it as the source of truth. Do not skip, merge or invent pages. If something is ambiguous, ask me once up front, then proceed.

## Scope (do not miss anything)
Build all of these, each as its own route, with the content blocks in the order the doc lists:

1. **Core:** Home, About Us, Services (hub), Contact Us, FAQs, Careers, Current Opportunities, Thank You, Blog index (`/blog/`) plus a blog post template with ~12 sample posts taken from the doc's topic list.
2. **Primary services (4):** Same Day, Next Day, Rush, Dedicated Courier.
3. **For-your-need (7):** Sortation, Final Mile, Home Delivery, E-Commerce Delivery, Mid-Mile, White Glove, Warehousing & Distribution. Also the combined `/primary-services/` and `/for-your-need/` pages.
4. **For-your-industry:** one page with 8 anchored sections (LTL/FTL, Pick Pack & Ship, Alcohol, Pharmaceutical, Manufacturers, Retailers, E-Commerce Retailers, 3PL); the menu deep-links to the anchors.
5. **Landing pages:** Flower Delivery Toronto, Christmas Tree Delivery Toronto.
6. **Policy / trust pages:** Corporate Responsibility (with download buttons), Data and Security (15 sections), AODA Accessibility Plan (all sections), Privacy Policy, Terms & Conditions.
7. **Utility:** Request A Freight (build it working; the live site's form is broken), Cart, Checkout, My Account (simple demo shells).
8. **Skip:** the live site's test and duplicate leftovers (`/testing/`, `/test-dedicated-courier-service/`, `/left-sidebar/`, the `-2` pages).

### Global components
- **Header:** top bar (phone +1-905-813-2188, Facebook, map link), logo, main menu with the **3-group Services mega-menu** (4 + 7 + 8 links), Careers, Contact, **Customer Login**, **Track Your Order** button; sticky header and a mobile drawer.
- **Footer:** CTA band, address (2770 Plymouth Dr, Oakville, ON L6H 6Y4), email, social links, all policy links, map embed placeholder.
- **Shared Request Quote form:** Name*, Moving From*, Email*, Moving To*, Message; validation; on submit go to Thank You. Used on Home, Services and every service page.
- **Contact forms:** the detailed contact form and the "Tell Us About Your Experience" feedback form, with the fields in the doc.
- **Customer Login / Track Your Order:** build mock pages (login form; tracking-number lookup showing a sample status timeline). Label them as prototype stand-ins for the external TMS.
- **Reusable service-page template:** hero + Get a Quote → service types → "What is…" explainer → key features → why-choose stats → numbered "How it works" steps → industries/coverage → benefits → FAQ accordion → quote form.
- **Home sections** in the doc's order: hero, advantage cards, proven-solutions cards, Trusted By logo strip, animated stat counters, 5-step How It Works, tabbed service explorer, awards banner, 2016–2024 timeline, Solutions for Every Mile, blog teasers, Get in Touch form.
- **Other widgets:** FAQ accordions, cookie-consent banner, job-listing table (with an empty state and a few sample jobs behind a toggle), scroll-reveal animations, SEO titles/meta per page, breadcrumbs.

## Content rules
- Reuse the real headings, copy and structure from the doc. Where the doc only summarises a section, write realistic copy in the same voice.
- Keep real facts (phone numbers, address, stats, coverage areas, timeline) exactly as in the doc.
- Use clearly marked placeholders for logos, photos and the map. Never use third-party brand logos.

## Design: "brilliant" theme
Premium, modern logistics brand: confident, fast, trustworthy.
- **Palette:** deep navy `#0B1F3A` base, electric blue `#1D6BFF` primary, vivid orange `#FF6B1A` accent for CTAs, warm white `#F7F9FC` surfaces. Provide a full dark mode.
- **Type:** Inter or Plus Jakarta Sans for body, a bold display face for headings. Generous scale, tight tracking on headlines.
- **Look:** large hero with gradient mesh and animated route lines / moving-truck motif; glass-morphism cards; soft shadows; 16–24px radii; icon set (Lucide); count-up stats; sticky mega-menu with hover previews; micro-interactions and smooth page transitions that respect `prefers-reduced-motion`.
- **Quality bar:** responsive from 360px to 1440px+, WCAG AA contrast, full keyboard navigation, visible focus, semantic HTML (the site publishes an AODA accessibility policy, so the prototype must live up to it).

## Technical approach
- Use the stack already in `/Users/shubham/client/Canada/onpace` if there is one. If the folder has no project, use **Vite + React + TypeScript + Tailwind + React Router**, with page content in typed data files (not hard-coded in JSX) so the service pages come from one template.
- No backend. Mock the forms, login and tracking in local state; persist nothing sensitive.
- Folder structure: `src/pages`, `src/components`, `src/data`, `src/styles`.

## Process
1. Read the doc and the project folder; reply with a **page checklist** (route → component → data file) and your stack choice. Wait for my OK.
2. Build the design tokens, layout (header/footer/mega-menu) and the shared components.
3. Build pages in this order: Home → service template with all 11 service pages → For your Industry → About/Contact/FAQs → Careers → Blog → policy pages → landing pages → utility pages.
4. Run the app, click through every route and every menu link, check mobile widths, and fix dead links or console errors.
5. Finish with a **coverage table** (doc page → route → done) proving nothing is missing, and the command to run the prototype.

## Definition of done
- Every page in the doc exists, is reachable from the menu or footer, and matches the doc's content order.
- Every form validates and routes to Thank You.
- No broken links or console errors; responsive; dark mode works.
