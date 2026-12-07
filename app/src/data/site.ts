export const site = {
  name: 'onpace',
  tagline: 'Simplify your logistics — Partner with us for reliable logistics solutions!',
  phone: '+1-905-813-2188',
  phoneHref: 'tel:+19058132188',
  hr: '289-814-4900',
  payroll: '519-478-0640',
  email: 'info@onpace.com', // placeholder: the live site obfuscates the address
  addressLine: '2770 Plymouth Drive',
  addressCity: 'Oakville, ON L6H 6Y4',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=2770+Plymouth+Dr+Oakville',
  facebook: 'https://www.facebook.com/',
  linkedin: 'https://www.linkedin.com/company/onpace',
  instagram: 'https://www.instagram.com/',
}

export interface NavLink { label: string; to: string; blurb?: string }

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
export const industryServices: NavLink[] = [
  { label: 'LTL / FTL', to: '/for-your-industry/#ltl-ftl' },
  { label: 'Pick, Pack & Ship', to: '/for-your-industry/#pick-pack-ship' },
  { label: 'Alcohol Delivery', to: '/for-your-industry/#alcohol-delivery' },
  { label: 'Pharmaceutical', to: '/for-your-industry/#pharmaceutical' },
  { label: 'Manufacturers', to: '/for-your-industry/#manufacturers' },
  { label: 'Retailers', to: '/for-your-industry/#retailers' },
  { label: 'E-Commerce Retailers', to: '/for-your-industry/#ecommerce-retailers' },
  { label: 'Third-Party Logistics', to: '/for-your-industry/#third-party-logistics' },
]

export const mainNav: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about-us/' },
]
export const afterServicesNav: NavLink[] = [
  { label: 'Careers', to: '/careers/' },
  { label: 'Contact', to: '/contact-us/' },
]

export const footerLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about-us/' },
  { label: 'Services', to: '/services/' },
  { label: 'Latest Articles', to: '/blog/' },
  { label: 'Corporate Responsibility', to: '/corporate-responsibility/' },
  { label: 'FAQs', to: '/faqs/' },
  { label: 'Request A Freight', to: '/request-a-freight/' },
  { label: 'Flower Delivery Toronto', to: '/flower-delivery-toronto/' },
  { label: 'Christmas Tree Delivery Toronto', to: '/christmas-tree-delivery-toronto/' },
]
export const policyLinks: NavLink[] = [
  { label: 'Privacy Policy', to: '/privacy-policy/' },
  { label: 'Terms & Condition', to: '/terms-condition/' },
  { label: 'Data and Security', to: '/data-security/' },
  { label: 'AODA Multi-year Accessibility Plan & Policy', to: '/multi-year-accessibility-plan-policy/' },
]
export const shopLinks: NavLink[] = [
  { label: 'Cart', to: '/cart/' },
  { label: 'Checkout', to: '/checkout/' },
  { label: 'My Account', to: '/my-account/' },
]
export const supportLinks: NavLink[] = [
  { label: 'Complaints and Suggestions', to: '/contact-us/#feedback' },
  { label: 'Get a Quote', to: '/contact-us/#quote' },
  { label: 'Tell Us About Your Experience', to: '/contact-us/#feedback' },
  { label: 'Customer Login', to: '/customer-login/' },
]

export interface FAQ { q: string; a: string }
export interface Step { title: string; desc: string }
export interface Item { title: string; desc: string; icon?: string }
export interface Stat { value: string; label: string }
