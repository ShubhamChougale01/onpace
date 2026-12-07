/** Single source of truth for routes. Feeds the router, header, footer and (Module 11) the sitemap. */
export type NavLink = { label: string; to: string; blurb?: string }
export type PageDef = { path: string; title: string; description: string }

export const ROUTES = {
  home: '/',
  about: '/about-us/',
  services: '/services/',
  primary: '/primary-services/',
  need: '/for-your-need/',
  industry: '/for-your-industry/',
  careers: '/careers/',
  opportunities: '/current-opportunities/',
  contact: '/contact-us/',
  faqs: '/faqs/',
  corporate: '/corporate-responsibility/',
  dataSecurity: '/data-security/',
  accessibility: '/multi-year-accessibility-plan-policy/',
  privacy: '/privacy-policy/',
  terms: '/terms-condition/',
  freight: '/request-a-freight/',
  thankYou: '/thank-you/',
  legacyThankYou: '/trank-you/',
  cart: '/cart/',
  checkout: '/checkout/',
  account: '/my-account/',
  login: '/customer-login/',
  track: '/track-your-order/',
  blog: '/blog/',
  quote: '/contact-us/#quote',
  feedback: '/contact-us/#feedback',
} as const

export const primaryServices: NavLink[] = [
  { label: 'Rush Delivery', to: '/rush-delivery-service/', blurb: 'Urgent, direct, non-stop in 2–3 hours.' },
  { label: 'Same Day Delivery', to: '/same-day-delivery-services/', blurb: 'Order by 11 a.m., delivered today.' },
  { label: 'Next Day Delivery', to: '/next-day-delivery-services/', blurb: 'Guaranteed next-business-day delivery.' },
  { label: 'Dedicated Courier Services', to: '/dedicated-courier-service/', blurb: 'A driver and vehicle exclusively yours.' },
]
export const needServices: NavLink[] = [
  { label: 'Sortation Services', to: '/package-sortation-systems/', blurb: 'High-speed parcel sorting and routing.' },
  { label: 'Final Mile Delivery', to: '/final-mile-delivery/', blurb: 'Doorstep delivery with proof.' },
  { label: 'Home Delivery', to: '/home-delivery-solutions/', blurb: 'Door-to-door residential delivery.' },
  { label: 'E-Commerce Delivery', to: '/ecommerce-delivery-solutions/', blurb: 'Integrated with your storefront.' },
  { label: 'Mid-Mile Delivery', to: '/mid-mile-delivery-services/', blurb: 'Warehouse to DC to store.' },
  { label: 'White-Glove Services', to: '/white-glove-delivery-services/', blurb: 'Inside delivery, assembly, cleanup.' },
  { label: 'Warehousing and Distribution', to: '/warehousing-distribution-services/', blurb: '3PL storage, pick, pack and ship.' },
]
const ind = (label: string, id: string): NavLink => ({ label, to: `${ROUTES.industry}#${id}` })
export const industryServices: NavLink[] = [
  ind('LTL / FTL', 'ltl-ftl'),
  ind('Pick, Pack & Ship', 'pick-pack-ship'),
  ind('Alcohol Delivery', 'alcohol-delivery'),
  ind('Pharmaceutical', 'pharmaceutical'),
  ind('Manufacturers', 'manufacturers'),
  ind('Retailers', 'retailers'),
  ind('E-Commerce Retailers', 'ecommerce-retailers'),
  ind('Third-Party Logistics', 'third-party-logistics'),
]
export const landingPages: NavLink[] = [
  { label: 'Flower Delivery Toronto', to: '/flower-delivery-toronto/' },
  { label: 'Christmas Tree Delivery Toronto', to: '/christmas-tree-delivery-toronto/' },
]

export const megaGroups = [
  { id: 'primary', title: 'Primary Services', hub: ROUTES.primary, links: primaryServices },
  { id: 'need', title: 'For Your Need', hub: ROUTES.need, links: needServices },
  { id: 'industry', title: 'For Your Industry', hub: ROUTES.industry, links: industryServices },
]

export const mainNav: NavLink[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
]
export const afterServicesNav: NavLink[] = [
  { label: 'Careers', to: ROUTES.careers },
  { label: 'Contact', to: ROUTES.contact },
]

export const footerCompany: NavLink[] = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services },
  { label: 'Latest Articles', to: ROUTES.blog },
  { label: 'Corporate Responsibility', to: ROUTES.corporate },
  { label: 'FAQs', to: ROUTES.faqs },
  { label: 'Request A Freight', to: ROUTES.freight },
  ...landingPages,
]
export const footerPolicies: NavLink[] = [
  { label: 'Privacy Policy', to: ROUTES.privacy },
  { label: 'Terms & Conditions', to: ROUTES.terms },
  { label: 'Data and Security', to: ROUTES.dataSecurity },
  { label: 'Accessibility Plan (AODA)', to: ROUTES.accessibility },
]
export const footerSupport: NavLink[] = [
  { label: 'Complaints and Suggestions', to: ROUTES.feedback },
  { label: 'Get a Quote', to: ROUTES.quote },
  { label: 'Tell Us About Your Experience', to: ROUTES.feedback },
  { label: 'Customer Login', to: ROUTES.login },
  { label: 'Cart', to: ROUTES.cart },
  { label: 'Checkout', to: ROUTES.checkout },
  { label: 'My Account', to: ROUTES.account },
]

const d = (path: string, title: string, description: string): PageDef => ({ path, title, description })
/** Every static page. Bodies are placeholders until Modules 05–09 replace them. */
export const pages: PageDef[] = [
  d(ROUTES.home, 'Canadian 3PL & Courier Delivery', 'onpace — reliable same-day, next-day and dedicated courier delivery across the GTA.'),
  d(ROUTES.about, 'About Us', 'About onpace, a Canadian 3PL and courier partner based in Oakville, ON.'),
  d(ROUTES.services, 'Services', 'All onpace delivery, logistics and warehousing services.'),
  d(ROUTES.primary, 'Primary Services', 'Same-day, next-day, rush and dedicated courier services.'),
  d(ROUTES.need, 'Services For Your Need', 'Final mile, home, e-commerce, mid-mile, white-glove, sortation and warehousing.'),
  d(ROUTES.industry, 'Services For Your Industry', 'Logistics solutions for LTL/FTL, retail, pharma, alcohol, manufacturing, e-commerce and 3PL.'),
  ...[...primaryServices, ...needServices, ...landingPages].map((l) => d(l.to, l.label, l.blurb ?? `${l.label} from onpace.`)),
  d(ROUTES.careers, 'Careers', 'Build your career with onpace.'),
  d(ROUTES.opportunities, 'Current Opportunities', 'Open roles at onpace.'),
  d(ROUTES.contact, 'Contact Us', 'Contact onpace for a quote, support or feedback.'),
  d(ROUTES.faqs, 'FAQs', 'Answers to common questions about onpace services.'),
  d(ROUTES.corporate, 'Corporate Responsibility', 'Supplier diversity, ethics and our code of conduct.'),
  d(ROUTES.dataSecurity, 'Data and Security', 'How onpace protects customer and company data.'),
  d(ROUTES.accessibility, 'AODA Multi-year Accessibility Plan & Policy', 'Our accessibility commitments under the AODA.'),
  d(ROUTES.privacy, 'Privacy Policy', 'How onpace handles personal information.'),
  d(ROUTES.terms, 'Terms & Conditions', 'Terms of service for onpace.'),
  d(ROUTES.freight, 'Request A Freight', 'Request a freight quote from onpace.'),
  d(ROUTES.thankYou, 'Thank You', 'Thanks — we received your request.'),
  d(ROUTES.cart, 'Cart', 'Demo cart (prototype).'),
  d(ROUTES.checkout, 'Checkout', 'Demo checkout (prototype).'),
  d(ROUTES.account, 'My Account', 'Demo account (prototype).'),
  d(ROUTES.login, 'Customer Login', 'Customer login (prototype stand-in for the TMS).'),
  d(ROUTES.track, 'Track Your Order', 'Track a shipment (prototype stand-in for the TMS).'),
  d(ROUTES.blog, 'Latest Articles', 'News and guides from the onpace team.'),
]

/** Route → service slug (backend `service.slug`) for the shared service / landing templates. */
export const serviceSlugByPath: Record<string, string> = {
  '/same-day-delivery-services/': 'same-day',
  '/next-day-delivery-services/': 'next-day',
  '/rush-delivery-service/': 'rush',
  '/dedicated-courier-service/': 'dedicated',
  '/package-sortation-systems/': 'sortation',
  '/final-mile-delivery/': 'final-mile',
  '/home-delivery-solutions/': 'home',
  '/ecommerce-delivery-solutions/': 'ecommerce',
  '/mid-mile-delivery-services/': 'mid-mile',
  '/white-glove-delivery-services/': 'white-glove',
  '/warehousing-distribution-services/': 'warehousing',
  '/flower-delivery-toronto/': 'flowers',
  '/christmas-tree-delivery-toronto/': 'trees',
}
export const landingPaths = new Set(['/flower-delivery-toronto/', '/christmas-tree-delivery-toronto/'])

/** Route → backend policy slug for the shared PolicyPage layout. */
export const policySlugByPath: Record<string, string> = {
  [ROUTES.corporate]: 'corporate-responsibility',
  [ROUTES.dataSecurity]: 'data-security',
  [ROUTES.accessibility]: 'aoda',
  [ROUTES.privacy]: 'privacy',
  [ROUTES.terms]: 'terms',
}
