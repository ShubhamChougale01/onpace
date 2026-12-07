# gologistics.net — Page-by-Page Inventory (Content & Features)

_Source: live crawl of every URL in `page-sitemap.xml` (37 pages) plus `post-sitemap.xml`, 2026-12-04. Text-only fetch, so JavaScript-rendered widgets may be missed. This replaces the earlier research summary and supersedes its "main navigation refuted" claim: the live header does contain the full Services menu below._

---

## 0. Site-wide overview

| Item | Detail |
|---|---|
| Platform | WordPress + Elementor (Qi Addons/Qi Blocks, Slider Revolution, "FreightExpress" theme core), Yoast SEO sitemaps |
| Forms | WPForms (main), Contact Form 7 present; cookie-consent plugin (Cookie Law Info) |
| Social feeds | Instagram Feed and Custom Twitter Feeds plugins installed |
| E-commerce plugin | WooCommerce shortcodes on Cart / Checkout / My Account pages (empty shells) |
| Sitemaps | pages (37), posts (~60), categories (1: `/category/global/`), authors (3) |
| External apps | `tms.gologistics.net` for Customer Login and Track Your Order (a separate Transport Management System, not part of this WordPress site) |
| Build vs. company | Footer credit: enterproductions.ca |

### Global header (all pages)
- Top bar: phone **+1-905-813-2188**, Facebook link, Google Maps link "2770 Plymouth Dr, Oakville"
- Logo (dark/light variants), mobile menu
- **Main menu:**
  - Home · About · **Services** (mega-menu) · Careers · Contact · **Customer Login** (TMS) · Track Your Order button (TMS)
  - Services mega-menu, 3 groups:
    - **Primary Services:** Rush Delivery · Same Day Delivery · Next Day Delivery · Dedicated Courier Services
    - **For your Need:** Sortation Services · Final Mile Delivery · Home Delivery · E-Commerce Delivery · Mid-Mile Delivery · White-Glove Services · Warehousing and Distribution
    - **For your Industry** (anchors on one page): LTL / FTL · Pick, Pack & Ship · Alcohol Delivery · Pharmaceutical · Manufacturers · Retailers · E-Commerce Retailers · Third-Party Logistics

### Global footer (all pages)
- Footer logo, "Simplify your logistics — Partner with us for reliable logistics solutions!" call-out
- Address: 2770 Plymouth Drive, Oakville, ON L6H 6Y4; email (obfuscated); Google Maps embed link
- Social: Facebook, LinkedIn (GOLogistics-Inc), Instagram
- Links: Home, About, Services, Latest Articles (`/blog/`), Corporate Responsibility, FAQs, Privacy Policy, Terms & Condition, Data and Security, AODA Multi-year Accessibility Plan & Policy, Complaints and Suggestions / Get a Quote / Tell Us About Your Experience (all → `/contact-us/`), Customer Login

### Reusable template on service pages
Most service pages share one structure: hero + "Get a Quote" button → service types → "What is …?" explainer → key features → "Why choose Go Logistics" stats → numbered "How it works" steps → industries or coverage areas → benefits → FAQ accordion → **Contact / Request Quote form**. Individual pages below only list what is distinctive.

### Shared "Request Quote" form (WPForms)
Fields: Name*, Moving From*, Email*, Moving To*, Message (optional) + hidden page-tracking fields (page title/URL/referrer); button **Request Quote**. Submits and redirects to `/trank-you/`.

---

## 1. Page-by-page

### 1. Home — `/`
- **Hero:** "Go Logistics – Your Nationwide Logistics Partner", Discover Our Services button; "from warehouse to doorstep… advanced technology and a highly vetted driver network"
- **The Go Logistics Advantage** (4 cards): Advanced Logistics Technology; Highly Vetted Driver Network; Fast, Reliable & Cost-Effective Solutions; Nationwide & Last-Mile Solutions; Get a Quote Today
- **Supply Chain Solutions That Work for You:** award-winning expertise, "since 2005" intro
- **Proven Logistics Solutions for Business Growth** (4 cards): Coverage Area, Quick Turnaround, Full Visibility, Diversified Fleet
- **Trusted By** logo strip (Best Buy, Shopify, Molson Coors, Meridian, C.H. Robinson, Sunwing, Ensenda and others)
- **Stats counters:** Deliveries, On-Time Performance, Years of Excellence, Last-Mile Routes ("Backed by 20 years")
- **How It Works** (5 steps): Create an Account → Place an Order → Pick-up and Handling → Tracking → Delivered & Confirmation
- **Explore Our Services** (tabs → "All Services"): Primary Services (sortation, area-code sorting, dispatch, pick-and-pack); For Your Industry; For Your Need
- **Awards banner:** "Excellence Delivered, Recognized Globally"
- **Timeline:** 2016 first partnership (~400k packages) · 2017 Toronto site (1.5M packages) · 2018 Cambridge/Oakville/Mississauga, same-day, next-day, sortation (3M+) · 2022 10+ Ontario sites (15M+/year) · 2024 100M+ packages
- **Solutions for Every Mile** (4 cards): Home Delivery, E-Commerce Delivery, Mid-Mile Delivery, White Glove Services; View All Services
- **Insights:** 3 latest blog teasers (date, category, title, View More) + Latest Articles link
- **Get in Touch** quote form (shared form above)
- _Note:_ `/testing/` is an exact duplicate of this page (see §3).

### 2. About Us — `/about-us/`
- Intro: Canadian 3PL founded 2005, HQ Oakville, ON; same-day, next-day, rush, final mile, white glove, e-commerce fulfilment
- **Who We Are:** started with one client / 400,000 packages a year; now 10+ Ontario locations, sprinter vans to tractor-trailers, 100M+ packages
- **Stats:** Million Packages Delivered, Years of Experience, Million Annual Deliveries, Operational Support, Brands Trust Go Logistics
- **What Go Logistics Does** (9 service blurbs): Same-Day (GTA, order by 11 a.m., 2–3 h rush), Next-Day, Rush, Dedicated Courier, Final/Last Mile, White Glove, Sortation, Warehousing & Distribution, E-Commerce (Shopify, WooCommerce)
- **Who We Serve:** E-commerce, Healthcare/Pharma, Manufacturing, Legal/Financial, Retail, Alcohol/Regulated, 3PL
- **Coverage Area:** GTA (same-day/rush/dedicated); Oakville, Mississauga, Burlington, Hamilton (full); Cambridge, Kitchener-Waterloo, London (next-day); Ottawa, Kingston (priority/overnight); national via carrier partners
- **Your Logistics Advantage** blocks: Coverage Area, Quick Turnaround (11 a.m. cut-off, 4–5 h basic, 2–3 h rush, direct), Full Visibility, Diversified Fleet, Experts in Accessible Logistics Solutions
- Features: stat counters, footer quote CTA

### 3. Services (hub) — `/services/`
- Index page listing all 3 groups with "Learn More" links (Primary Services 4, For your Need 7, For your Industry 8)
- **Contact Us Now** quote form ("Let's Get Moving!")

### 4. Primary Services — `/primary-services/`
- Single long page covering **Same Day Delivery** (Same-Day Service: order by 11 a.m.; Basic Delivery: 4–5 h if ordered before 1 p.m.; Rush: 2–3 h), **Next Day Delivery** (Priority Scheduling, Affordable Rates, Wide Coverage, Real-Time Visibility) and **Rush Delivery** (Faster Deliveries, Direct Process, Transparent Communication), each with a Get a Quote button
- **FAQ accordion** (7+ Qs): services, industries, regions, tracking, quotes, differentiators, tracking technology
- Quote form

### 5. For your Need — `/for-your-need/`
- Single page with anchored sections, each with benefit cards and Get a Quote: **Sortation Services** (Fast Processing, Scalability, Real-Time Visibility); **Final Mile** (Dedicated Drivers, Advanced Technology, Flexible Options, Customer Satisfaction); **Home Delivery**; **E-Commerce Delivery** (Speed, Innovation, Flexibility, Professionalism); **Mid-Mile** (Clearing Mid-Mile Barriers, LTL, Tailgate & Mall Delivery); **White Glove** (Expert Assembly, Flexible Scheduling, Sensitive Products, Brand Values); **Warehousing & Distribution**
- Quote form

### 6. For your Industry — `/for-your-industry/`
- Eight anchored sections (menu deep-links `#ltl-ftl`, `#pick-pack-ship`, etc.), each with Get a Quote:
  - **LTL / FTL** — LTL Shipping, FTL Shipping, Diverse Fleet (cube vans to tractor-trailers), Comprehensive Tracking
  - **Pick, Pack & Ship** — Inventory Management, Accurate Order Fulfillment, Custom Packaging, Seamless Shipping
  - **Alcohol Delivery** — licensed/certified drivers, regulatory compliance, discreet and secure delivery
  - **Pharmaceutical** — temperature-sensitive/fragile transport, shipment visibility, compliance, trained drivers
  - **Manufacturers** — Customer-Centric Approach, 24/7 Communication, Cost Reduction, Brand Protection, cross-dock
  - **Retailers** — Big and Bulky Deliveries, Cross-Dock Expertise, Exceptional Customer Service
  - **E-Commerce Retailers** and **Third-Party Logistics**
- Quote form

### 7. Same Day Delivery — `/same-day-delivery-services/`
- Hero (Toronto & GTA same-day courier); service types: Same-Day Courier, Parcel Delivery, Freight Services, On-Demand & Scheduled
- "What is same-day delivery in the GTA?" explainer
- **How it works (4 steps):** request pickup online → confirm shipment details → real-time tracking → delivered by end of day with instant confirmation
- **Why choose us stats:** 100M+ deliveries, 99.8% on-time, 10,000+ verified reviews, 20+ years, 500K+ route miles; vetted couriers, tracking technology, security protocols
- **Industries:** E-commerce retailers, florists, hospitals and labs, legal firms, manufacturers and distributors
- FAQ, quote form

### 8. Next Day Delivery — `/next-day-delivery-services/`
- Flexible options: Overnight Shipping, 2 Day Shipping, Next Day Domestic, Next Day Expedited
- **How it works (4 steps):** online/phone booking → pickup → real-time tracking → guaranteed next-business-day delivery
- Why choose us: speed, 100M+ deliveries, 500K+ routes, 20+ years, high-value/secure specialists
- **Coverage list:** Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill and more
- FAQ, quote form

### 9. Rush Delivery — `/rush-delivery-service/`
- Offerings: Rush Courier Toronto, Rush Freight GTA, Urgent Courier GTA
- **Key features (7):** guaranteed on-time, real-time tracking, dedicated courier teams, flexible scheduling, direct non-stop transport, specialized handling, smart route optimization
- Why Go Logistics (on-time record, tracking tech, dedicated urgent fleet, transparent pricing, 24/7 dispatch)
- **Industries:** manufacturing parts, medical supplies, retail replenishment, emergency documents, electronics
- FAQ, quote form

### 10. Dedicated Courier Service — `/dedicated-courier-service/`
- Offerings (6): Dedicated Freight, Exclusive Delivery, Custom Delivery Solutions, Dedicated Delivery System, Exclusive Deliveries, Custom Freight Delivery
- "What is a dedicated courier service?" explainer; why choose us
- **How it works (6 steps):** request → share details → tailored planning → assign dedicated courier → real-time tracking and communication → delivery confirmation and feedback
- Benefits: personal attention, speed, secure handling, technology, dedicated support; industries (Healthcare & Medical and others)
- FAQ, quote form

### 11. Package Sortation Services — `/package-sortation-systems/`
- Services (8): Parcel Processing, Automated Sortation, Manual Sorting, E-commerce Parcel Sorting, Distribution Centre Sortation, Cross-Docking & Consolidation, Integrated Warehouse & Sortation, Package Routing & Dispatch
- Key features: Precision & Accuracy, Seamless Integration, High-Speed Processing, Smart Adaptive Scalability
- Why sortation matters; benefits; why choose us (cutting-edge technology, customized solutions, experienced team, transparent reporting)
- **Process:** shipment receiving → barcode scanning and verification → intelligent sortation → dispatch
- FAQ, quote form

### 12. Final Mile Delivery — `/final-mile-delivery/`
- Types: Residential, B2B Last Mile, Same-Day, Temperature-Controlled, White Glove
- "Trusted by top businesses" logos; "What is final mile delivery?"
- Why choose us (6): experience, GTA coverage, real-time tracking, flexible options, vetted drivers, cost-effective
- **Process (6 steps):** shipment request → verification and planning → pickup and dispatch → tracking activation → transit and handling → secure delivery with proof
- Benefits of outsourcing: lower costs, faster delivery, better customer experience
- FAQ, quote form

### 13. Home Delivery — `/home-delivery-solutions/`
- Services: Residential Home Delivery, E-commerce Home Delivery (GTA/Canada), Parcel Delivery for Businesses, Last Mile (GTA/Canada)
- Key features: Door-to-Door, Real-Time Tracking, Flexible Scheduling, Secure Handling
- Why choose us (8): GTA reliability, 24/7 support, parcel handling, tracking, optimized last mile, performance metrics, transparent pricing, e-commerce/residential expertise
- Process: book online or via integration → verification and dispatch → real-time transit tracking → delivery
- FAQ, quote form

### 14. E-Commerce Delivery — `/ecommerce-delivery-solutions/`
- Services: Expedited, Last-Mile, Standard e-commerce shipping
- **Key features (6):** Automated Shipping Notifications, Simplified Returns Management, Real-Time Order Tracking, Customizable Shipping Options, Scalable Fulfillment Infrastructure, Secure Handling
- Why choose us: 20+ years, 99%+ on-time, GTA-wide, 100MM+ packages, technology-driven, 5,000+ reviews
- **Workflow (6 steps):** order intake and platform integration → inventory receiving → pick/pack/QA → automated sortation and linehaul → last mile → tracking and confirmation
- Measurable benefits; FAQ (Shopify/WooCommerce/Magento/API integration, label generation, returns); quote form

### 15. Mid-Mile Delivery — `/mid-mile-delivery-services/`
- Services: Warehouse-to-Distribution Centre, Distribution Centre-to-Retail Store, Inter-Facility Logistics
- Key features (6): Dedicated Fleet Management, Cross-Docking & Consolidation, Optimized Routes, Real-Time Visibility, Scalability, Secure Handling and Compliance
- Why trust us (8 stat/claim blocks); **process:** inbound processing → automated sortation → quality control and dispatch prep → load planning and transport
- FAQ, quote form

### 16. White Glove Delivery — `/white-glove-delivery-services/`
- Offerings: Fragile Items, High-Value Goods, Specialty Items; "What is white glove?" and "What's included"
- Top features (6): flexible scheduling, inside delivery and placement, custom packing and crating, expert handling, end-to-end solutions, secure/trackable
- **Process (6 steps):** planning → packing/crating → pickup and transport → door-to-room delivery → assembly and installation → debris removal and cleanup
- Why Go Logistics (20 years, 5,000+ reviews, 100M packages goal); FAQ, quote form

### 17. Warehousing & Distribution — `/warehousing-distribution-services/`
- Services: Package Distribution, 3PL Logistics, Warehousing
- Key features: Cross-Docking, Inventory Management System (WMS), Pick/Pack/Ship, Flexible Storage
- Why smart brands choose us: 30% cost reduction, advanced technology, transparent pricing, 98% on-time shipment, supply-chain experts
- Benefits (6) and **process** (inbound receiving → secure/climate-controlled storage → …); FAQ, quote form

### 18. Flower Delivery Toronto — `/flower-delivery-toronto/`
- Landing page for florists: "flower delivery, not floristry" (what Go Logistics does / does not do)
- Same-day flower delivery; partner types (florists, corporate gifting, gift boxes/subscriptions, online shops, event/wedding florists)
- **Process (6 steps):** setup and onboarding → submit orders → studio pickup → live tracking → delivery and confirmation → real-time support
- Differentiators; **service areas:** Toronto (416), Mississauga/Brampton (905 West), West/North/East GTA, Hamilton corridor
- FAQ, quote form

### 19. Christmas Tree Delivery Toronto — `/christmas-tree-delivery-toronto/`
- Seasonal landing page for farms, lots, garden centres, online sellers, corporate/commercial
- What Go Logistics handles vs. does not; same-day options
- **Process (6 steps):** partner account setup → order submission → pickup → scheduled-window delivery → proof of delivery → exception management
- Why retailers partner with us; coverage (same regions as flowers); FAQ, quote form

### 20. Careers — `/careers/`
- Join Our Team intro ("Careers at GO Integrated Group")
- **Mission, Vision, Values** (Teamwork, Customer Focus, Honesty and Integrity, Positive Attitude, Open Communication, Accountability, Caring)
- **Benefits & Employee Testimonials** dynamic post feed (currently empty: "No posts were found")
- Why Join Us; **Current Openings → See Current Opportunities** button
- Contacts: HR 289-814-4900, Payroll 519-478-0640, email

### 21. Current Opportunities — `/current-opportunities/`
- "Open Positions" table (Position / Location / Type / Apply) fed by a dynamic job-post query, **currently empty** ("No posts were found")

### 22. Contact Us — `/contact-us/`
- "Let's simplify your logistics journey"; call 1-905-813-2188; Contact & Support, Customer Login, Get a Quote buttons
- **Form 1 "Allow Us to Reach Out to You":** Name (first/last)*, Email*, Phone*, Business/Organization, Request*
- **Form 2 "Tell Us About Your Experience" (complaints/suggestions):** Name (first/last)*, Email*, Subject*, Comment or Message*
- **Contact HR & Recruitment** block: 289-814-4900

### 23. FAQs — `/faqs/`
- "Frequently Asked Questions About Go Logistics" accordion, 11+ Qs: services, industries, regions, tracking, quotes, differentiators, tracking technology (real-time GPS, notifications, API), e-commerce integrations (Shopify, WooCommerce, Magento, custom APIs), vehicle types (cargo vans, box trucks, straight trucks, tailgate/liftgate), automated label generation, reverse logistics

### 24. Corporate Responsibility — `/corporate-responsibility/`
- **Supplier diversity** (CAMSC certification, valid 04/11/2024–04/11/2025)
- **Modern Slavery Act** transparency commitment with CEO quote and **View Report** button
- Diversity & Inclusion statement; Ethics & Compliance statement
- **Code of Conduct** (Integrity and Transparency, Accountability, Respect) with **Download Code of Conduct** file

### 25. Data and Security — `/data-security/`
- Policy document, 15 numbered sections: Purpose, Scope, Hosting and Storage, Backup and Monitoring, Failover and Disaster Recovery, Access Management, Secure Software Development, Encryption, Authentication and Access Controls, Employee Training, Third-Party Sharing, Retention and Deletion, Incident Response and Breach Notification, Compliance and Review, Contact

### 26. AODA Multi-year Accessibility Plan & Policy — `/multi-year-accessibility-plan-policy/`
- Long compliance document: Statement of Commitment; Definitions; Meeting the Requirements (Training, Best Practices, Procurement); **Customer Service Policy** (9 subsections: services for people with disabilities, communication, telephone, assistive devices, service animals, support persons, temporary disruption notice, training, feedback process); **Employment Policy** (8: recruitment, accessible formats, emergency response info, accommodation plans, return to work, performance management, job-description review, accommodation request); **Information & Communications Policy** (alternate formats, websites, …)

### 27. Privacy Policy and 28. Terms & Condition
- Linked from the footer at `/privacy-policy/` and `/terms-condition/`. **They are not in `page-sitemap.xml`**, so they were not crawled here; confirm their content separately.

### 29. Request A Freight — `/request-a-freight/`
- Heading only; body shows **"Error: Contact form not found."** The form it should embed is missing (**broken page**).

### 30. Thank You — `/trank-you/` (sic)
- "Thanks for your message — we're processing your message and will contact you as soon as possible." Form-submission confirmation page (slug is misspelled) with the FAQ accordion repeated below.

### 31. Cart — `/cart/` · 32. Checkout — `/checkout/` · 33. My account — `/my-account/`
- Empty WooCommerce shells (`[woocommerce_cart]`, `[woocommerce_checkout]`, `[woocommerce_my_account]`); no products or store content found. Not linked from visible navigation.

### 34. Blog — `/blog/` (linked as "Latest Articles")
- Blog index; **~60 articles** in `post-sitemap.xml`, category "Logistics/Delivery/Global". Topics include: same-day vs. rush, dedicated courier costs/guide, e-commerce fulfilment cost in Ontario, white-glove provider guides, mattress delivery Toronto, pharmaceutical logistics, parcel sortation, warehousing guides, last-mile trends/challenges, AI and route optimization, Canada Post strike coverage, tariff and de-minimis news, parcel theft prevention, choosing a 3PL, packing services, Oakville local courier. Updated through 2026-11-27.

---

## 2. Feature summary (cross-page)

| Feature | Where | Notes |
|---|---|---|
| Quote request form (WPForms) | Home, Services hub, every service page | Moving From/To fields; redirects to Thank You |
| Detailed contact form | Contact Us | Phone, organization, request |
| Feedback/complaints form | Contact Us | "Tell Us About Your Experience" |
| Customer Login | Header, mobile header, footer, Contact | → TMS portal (external subdomain) |
| Track Your Order | Header button | → TMS tracking form (external subdomain) |
| Services mega-menu | Header | 3 groups, 19 links (4 + 7 + 8) |
| FAQ accordions | FAQs, Primary Services, Thank You, most service pages | |
| Stat counters / timeline / logo strip | Home, About, service pages | |
| Dynamic job listings | Careers, Current Opportunities | Both currently empty |
| Blog | `/blog/`, home teasers | ~60 posts, 3 authors |
| Downloads | Corporate Responsibility | Modern Slavery report, Code of Conduct |
| Compliance/policy pages | Data & Security, AODA, Privacy, Terms | |
| Cookie consent | Site-wide | Cookie Law Info plugin |
| Social links/feeds | Header, footer | Facebook, LinkedIn, Instagram |
| Google Maps | Header, footer, embed | Oakville HQ |
| WooCommerce | Cart, Checkout, My account | Unused shells |
| Live chat / chatbot | none found | text-only fetch; a script-loaded widget could be missed |

## 3. Issues / leftovers worth flagging
- `/testing/` is a byte-identical copy of the Home page (indexed in the sitemap).
- `/test-dedicated-courier-service/` is a draft: title "test Dedicated Courier Service", national copy ("Canada"), no FAQ; the real page is `/dedicated-courier-service/`.
- `/left-sidebar/` and the `-2` duplicates (`/cart-2/`, `/checkout-2/`, `/my-account-2/`) are template leftovers; `/my-account-2/` and `/left-sidebar/` returned **503** at crawl time.
- `/request-a-freight/` is broken (form missing).
- `/trank-you/` slug is misspelled.
- Careers and Current Opportunities show no live content.
- `/privacy-policy/` and `/terms-condition/` are missing from the page sitemap.

## 4. Complete page list (37 in `page-sitemap.xml`)
`/` · `/about-us/` · `/services/` · `/primary-services/` · `/for-your-need/` · `/for-your-industry/` · `/same-day-delivery-services/` · `/next-day-delivery-services/` · `/rush-delivery-service/` · `/dedicated-courier-service/` · `/package-sortation-systems/` · `/final-mile-delivery/` · `/home-delivery-solutions/` · `/ecommerce-delivery-solutions/` · `/mid-mile-delivery-services/` · `/white-glove-delivery-services/` · `/warehousing-distribution-services/` · `/flower-delivery-toronto/` · `/christmas-tree-delivery-toronto/` · `/careers/` · `/current-opportunities/` · `/contact-us/` · `/faqs/` · `/corporate-responsibility/` · `/data-security/` · `/multi-year-accessibility-plan-policy/` · `/request-a-freight/` · `/trank-you/` · `/cart/` · `/checkout/` · `/my-account/` · plus leftovers `/testing/` · `/test-dedicated-courier-service/` · `/left-sidebar/` · `/cart-2/` · `/checkout-2/` · `/my-account-2/`
