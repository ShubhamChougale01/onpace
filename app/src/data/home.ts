import type { Item, Stat } from './site'

export const advantage: Item[] = [
  { title: 'Advanced Logistics Technology', desc: 'Real-time GPS tracking, automated notifications and API integrations.', icon: 'Cpu' },
  { title: 'Highly Vetted Driver Network', desc: 'Screened, trained and uniformed drivers you can trust with your brand.', icon: 'UserCheck' },
  { title: 'Fast, Reliable & Cost-Effective Solutions', desc: 'Optimized routes and transparent pricing without surprises.', icon: 'Gauge' },
  { title: 'Nationwide & Last-Mile Solutions', desc: 'From the GTA doorstep to national reach via carrier partners.', icon: 'Globe' },
]
export const proven: Item[] = [
  { title: 'Coverage Area', desc: 'GTA, Southwestern Ontario and priority service to Ottawa and Kingston.', icon: 'Map' },
  { title: 'Quick Turnaround', desc: '11 a.m. cut-off, 4–5 h basic and 2–3 h rush, direct.', icon: 'Timer' },
  { title: 'Full Visibility', desc: 'Track every parcel from pick-up to proof of delivery.', icon: 'Eye' },
  { title: 'Diversified Fleet', desc: 'Sprinter vans to tractor-trailers for every load.', icon: 'Truck' },
]
export const homeStats: Stat[] = [
  { value: '100M+', label: 'Deliveries' },
  { value: '99.8%', label: 'On-Time Performance' },
  { value: '20', label: 'Years of Excellence' },
  { value: '500K+', label: 'Last-Mile Routes' },
]
export const howItWorks: Item[] = [
  { title: 'Create an Account', desc: 'Sign up in minutes and set your preferences.', icon: 'UserPlus' },
  { title: 'Place an Order', desc: 'Book online, by phone or via integration.', icon: 'ClipboardList' },
  { title: 'Pick-up and Handling', desc: 'A vetted driver collects and handles your freight.', icon: 'PackageCheck' },
  { title: 'Tracking', desc: 'Follow progress in real time.', icon: 'Navigation' },
  { title: 'Delivered & Confirmation', desc: 'Proof of delivery sent instantly.', icon: 'BadgeCheck' },
]
export const explorer = {
  all: [] as { title: string; desc: string; to: string }[],
  tabs: [
    { id: 'primary', label: 'Primary Services', items: [
      { title: 'Sortation', desc: 'High-speed parcel sorting.', to: '/package-sortation-systems/' },
      { title: 'Area-code sorting', desc: 'Routes built by postal area.', to: '/package-sortation-systems/' },
      { title: 'Dispatch', desc: '24/7 dispatch and routing.', to: '/rush-delivery-service/' },
      { title: 'Pick-and-pack', desc: 'Accurate order fulfilment.', to: '/for-your-industry/#pick-pack-ship' },
    ] },
    { id: 'industry', label: 'For Your Industry', items: [
      { title: 'LTL / FTL', desc: 'Cube vans to tractor-trailers.', to: '/for-your-industry/#ltl-ftl' },
      { title: 'Pharmaceutical', desc: 'Compliant, temperature-aware.', to: '/for-your-industry/#pharmaceutical' },
      { title: 'Retailers', desc: 'Big, bulky and cross-dock.', to: '/for-your-industry/#retailers' },
      { title: 'Third-Party Logistics', desc: 'Capacity for 3PLs.', to: '/for-your-industry/#third-party-logistics' },
    ] },
    { id: 'need', label: 'For Your Need', items: [
      { title: 'Final Mile', desc: 'Doorstep delivery with proof.', to: '/final-mile-delivery/' },
      { title: 'Mid-Mile', desc: 'Warehouse to DC to store.', to: '/mid-mile-delivery-services/' },
      { title: 'White Glove', desc: 'Premium inside delivery.', to: '/white-glove-delivery-services/' },
      { title: 'Warehousing', desc: 'Flexible 3PL storage.', to: '/warehousing-distribution-services/' },
    ] },
  ],
}
export const timeline = [
  { year: '2016', text: 'First partnership — roughly 400,000 packages delivered.' },
  { year: '2017', text: 'Toronto site opens — 1.5M packages.' },
  { year: '2018', text: 'Cambridge, Oakville and Mississauga added; same-day, next-day and sortation launched — 3M+ packages.' },
  { year: '2022', text: '10+ Ontario sites — 15M+ packages per year.' },
  { year: '2024', text: '100M+ packages delivered.' },
]
export const mile: Item[] = [
  { title: 'Home Delivery', desc: 'Door-to-door residential delivery.', icon: 'Home' },
  { title: 'E-Commerce Delivery', desc: 'Integrated with your storefront.', icon: 'ShoppingCart' },
  { title: 'Mid-Mile Delivery', desc: 'Warehouse to distribution centre to store.', icon: 'Route' },
  { title: 'White Glove Services', desc: 'Inside delivery, assembly and cleanup.', icon: 'Sparkles' },
]
export const mileLinks = ['/home-delivery-solutions/', '/ecommerce-delivery-solutions/', '/mid-mile-delivery-services/', '/white-glove-delivery-services/']
