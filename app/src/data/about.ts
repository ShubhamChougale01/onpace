import type { Item, Stat } from './site'
export const aboutStats: Stat[] = [
  { value: '100M+', label: 'Million Packages Delivered' },
  { value: '20', label: 'Years of Experience' },
  { value: '15M+', label: 'Million Annual Deliveries' },
  { value: '24/7', label: 'Operational Support' },
  { value: '500+', label: 'Brands Trust onpace' },
]
export const does: Item[] = [
  { title: 'Same-Day', desc: 'GTA delivery when ordered by 11 a.m.; 2–3 h rush.', icon: 'Zap' },
  { title: 'Next-Day', desc: 'Guaranteed next-business-day delivery.', icon: 'CalendarCheck' },
  { title: 'Rush', desc: 'Direct, non-stop urgent delivery.', icon: 'Rocket' },
  { title: 'Dedicated Courier', desc: 'A driver and vehicle exclusively yours.', icon: 'UserCheck' },
  { title: 'Final / Last Mile', desc: 'Doorstep delivery with proof.', icon: 'MapPinned' },
  { title: 'White Glove', desc: 'Inside delivery, assembly and cleanup.', icon: 'Sparkles' },
  { title: 'Sortation', desc: 'High-speed parcel sorting.', icon: 'ScanBarcode' },
  { title: 'Warehousing & Distribution', desc: 'Flexible 3PL storage and fulfilment.', icon: 'Warehouse' },
  { title: 'E-Commerce', desc: 'Shopify and WooCommerce integrations.', icon: 'ShoppingCart' },
]
export const serve = ['E-commerce', 'Healthcare / Pharma', 'Manufacturing', 'Legal / Financial', 'Retail', 'Alcohol / Regulated', '3PL']
export const coverage = [
  { t: 'GTA', d: 'Same-day, rush and dedicated service.' },
  { t: 'Oakville, Mississauga, Burlington, Hamilton', d: 'Full service coverage.' },
  { t: 'Cambridge, Kitchener-Waterloo, London', d: 'Next-day delivery.' },
  { t: 'Ottawa, Kingston', d: 'Priority / overnight.' },
  { t: 'National', d: 'Via trusted carrier partners.' },
]
export const advantageBlocks: Item[] = [
  { title: 'Coverage Area', desc: 'GTA, Southwestern Ontario, Ottawa and Kingston, plus national reach.', icon: 'Map' },
  { title: 'Quick Turnaround', desc: '11 a.m. cut-off, 4–5 h basic, 2–3 h rush, direct.', icon: 'Timer' },
  { title: 'Full Visibility', desc: 'Real-time tracking and proof of delivery.', icon: 'Eye' },
  { title: 'Diversified Fleet', desc: 'Sprinter vans to tractor-trailers.', icon: 'Truck' },
  { title: 'Experts in Accessible Logistics Solutions', desc: 'Accessibility built into our service, policy and website.', icon: 'Accessibility' },
]
