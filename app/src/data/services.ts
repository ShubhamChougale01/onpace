import type { FAQ, Item, Step, Stat } from './site'
import { generalFaqs } from './faqs'

export interface ServiceData {
  slug: string
  path: string
  group: 'primary' | 'need' | 'landing'
  name: string
  h1: string
  meta: string
  sub: string
  icon: string
  typesHeading: string
  types: Item[]
  whatIs: { title: string; body: string[] }
  featuresHeading: string
  features: Item[]
  whyHeading: string
  stats: Stat[]
  whyPoints: string[]
  stepsHeading: string
  steps: Step[]
  audienceHeading: string
  audience: string[]
  benefitsHeading: string
  benefits: Item[]
  faqs: FAQ[]
  anchor?: string
  scope?: { does: string[]; doesNot: string[] }
}

const f = (i: number[]) => i.map((n) => generalFaqs[n])
const commonStats: Stat[] = [{ value: '100M+', label: 'Deliveries' }, { value: '99.8%', label: 'On-time performance' }, { value: '20+', label: 'Years of excellence' }, { value: '500K+', label: 'Route miles' }]

export const services: ServiceData[] = [
  {
    slug: 'same-day', path: '/same-day-delivery-services/', group: 'primary', name: 'Same Day Delivery', icon: 'Zap',
    h1: 'Same Day Delivery Services in Toronto & the GTA', meta: 'Reliable same-day courier and parcel delivery across Toronto and the GTA. Order by 11 a.m., delivered today.',
    sub: 'Toronto & GTA same-day courier — order by 11 a.m. and have it delivered before the day ends.',
    typesHeading: 'Our same-day delivery services',
    types: [
      { title: 'Same-Day Courier', desc: 'Documents and small parcels picked up and delivered within hours.', icon: 'Bike' },
      { title: 'Parcel Delivery', desc: 'Reliable same-day parcel delivery for businesses of every size.', icon: 'Package' },
      { title: 'Freight Services', desc: 'Pallets and larger loads moved the same day across the GTA.', icon: 'Truck' },
      { title: 'On-Demand & Scheduled', desc: 'Book a one-off urgent run or schedule recurring daily routes.', icon: 'CalendarClock' },
    ],
    whatIs: { title: 'What is same-day delivery in the GTA?', body: ['Same-day delivery means your shipment is collected and delivered on the day you book it. Orders placed by 11 a.m. qualify for same-day service across the GTA.', 'Basic delivery takes 4–5 hours when ordered before 1 p.m., and rush service gets there in 2–3 hours.'] },
    featuresHeading: 'Service options', features: [
      { title: 'Same-Day Service', desc: 'Order by 11 a.m. for delivery by end of day.', icon: 'Sun' },
      { title: 'Basic Delivery', desc: '4–5 hours when ordered before 1 p.m.', icon: 'Clock' },
      { title: 'Rush', desc: '2–3 hours, direct with no stops.', icon: 'Gauge' },
    ],
    whyHeading: 'Why choose onpace for same-day delivery', stats: commonStats,
    whyPoints: ['Vetted couriers with background checks', 'Real-time tracking technology', 'Robust security protocols for every parcel', 'Instant delivery confirmation'],
    stepsHeading: 'How it works', steps: [
      { title: 'Request pickup online', desc: 'Book in minutes with our form or by phone.' },
      { title: 'Confirm shipment details', desc: 'We verify size, weight and timing and confirm the price.' },
      { title: 'Real-time tracking', desc: 'Follow your driver from pick-up to doorstep.' },
      { title: 'Delivered by end of day', desc: 'You receive instant confirmation with proof of delivery.' },
    ],
    audienceHeading: 'Industries we serve', audience: ['E-commerce retailers', 'Florists', 'Hospitals and labs', 'Legal firms', 'Manufacturers and distributors'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Speed you can plan around', desc: 'Predictable cut-offs and delivery windows.', icon: 'Timer' },
      { title: 'Happier customers', desc: 'Same-day arrival raises satisfaction and repeat orders.', icon: 'Smile' },
      { title: 'Secure handling', desc: 'Sealed, tracked and signed for.', icon: 'ShieldCheck' },
    ],
    faqs: [
      { q: 'What is the same-day cut-off time?', a: 'Order by 11 a.m. for same-day service. Basic delivery (4–5 hours) is available if ordered before 1 p.m.' },
      { q: 'How fast is rush same-day delivery?', a: 'Rush deliveries arrive in 2–3 hours, direct with no intermediate stops.' },
      { q: 'Which areas are covered?', a: 'Toronto and the entire GTA, including Mississauga, Brampton, Vaughan, Markham and Oakville.' },
      ...f([3, 4]),
    ],
  },
  {
    slug: 'next-day', path: '/next-day-delivery-services/', group: 'primary', name: 'Next Day Delivery', icon: 'CalendarCheck',
    h1: 'Next Day Delivery Services Across Ontario', meta: 'Guaranteed next-business-day delivery with priority scheduling, affordable rates and real-time visibility.',
    sub: 'Priority scheduling, affordable rates and wide coverage — delivered by the next business day.',
    typesHeading: 'Flexible next-day options',
    types: [
      { title: 'Overnight Shipping', desc: 'Picked up tonight, delivered first thing tomorrow.', icon: 'Moon' },
      { title: '2 Day Shipping', desc: 'A cost-effective option for less urgent freight.', icon: 'Calendar' },
      { title: 'Next Day Domestic', desc: 'Guaranteed next-business-day delivery within Ontario.', icon: 'MapPin' },
      { title: 'Next Day Expedited', desc: 'Earlier delivery windows for time-sensitive loads.', icon: 'Rocket' },
    ],
    whatIs: { title: 'What is next-day delivery?', body: ['Next-day delivery guarantees your shipment arrives on the next business day. It balances speed and cost, ideal for replenishment, B2B orders and e-commerce.', 'onpace combines priority scheduling with a wide Ontario network to keep promises on time.'] },
    featuresHeading: 'What you get', features: [
      { title: 'Priority Scheduling', desc: 'Your freight is routed first.', icon: 'ListOrdered' },
      { title: 'Affordable Rates', desc: 'Transparent pricing with no surprises.', icon: 'BadgeDollarSign' },
      { title: 'Wide Coverage', desc: 'Across the GTA and key Ontario cities.', icon: 'Globe' },
      { title: 'Real-Time Visibility', desc: 'Track every milestone online.', icon: 'Eye' },
    ],
    whyHeading: 'Why choose onpace for next-day delivery', stats: [{ value: '100M+', label: 'Deliveries' }, { value: '500K+', label: 'Routes' }, { value: '20+', label: 'Years' }, { value: '99%', label: 'On-time' }],
    whyPoints: ['Speed backed by a dense route network', 'Specialists in high-value and secure goods', 'Dedicated account support', 'Proof of delivery on every drop'],
    stepsHeading: 'How it works', steps: [
      { title: 'Book online or by phone', desc: 'Share pick-up, drop-off and package details.' },
      { title: 'Pick-up', desc: 'A vetted driver collects your freight.' },
      { title: 'Real-time tracking', desc: 'Follow progress through our network.' },
      { title: 'Next-business-day delivery', desc: 'Guaranteed delivery with confirmation.' },
    ],
    audienceHeading: 'Coverage', audience: ['Toronto', 'Mississauga', 'Brampton', 'Vaughan', 'Markham', 'Richmond Hill', 'Oakville', 'Hamilton', 'and more'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Lower cost than same-day', desc: 'Pay for speed only where it matters.', icon: 'PiggyBank' },
      { title: 'Reliable promise', desc: 'Delivery commitments you can share with customers.', icon: 'BadgeCheck' },
      { title: 'Secure handling', desc: 'Specialist care for high-value freight.', icon: 'Lock' },
    ],
    faqs: [
      { q: 'What is the cut-off for next-day delivery?', a: 'Book by mid-afternoon for guaranteed next-business-day delivery. Contact dispatch for exact local cut-offs.' },
      { q: 'Do you deliver to Ottawa or Kingston?', a: 'Yes — priority/overnight service runs to Ottawa and Kingston.' },
      ...f([2, 3, 4]),
    ],
  },
  {
    slug: 'rush', path: '/rush-delivery-service/', group: 'primary', name: 'Rush Delivery', icon: 'Rocket',
    h1: 'Rush Delivery Service — Urgent Courier in Toronto & the GTA', meta: 'Rush courier and urgent freight in the GTA with direct non-stop transport and 24/7 dispatch.',
    sub: 'When it cannot wait, our rush couriers go direct — typically in 2–3 hours.',
    typesHeading: 'Rush offerings',
    types: [
      { title: 'Rush Courier Toronto', desc: 'Direct urgent courier across the city.', icon: 'Bike' },
      { title: 'Rush Freight GTA', desc: 'Urgent pallets and larger loads.', icon: 'Truck' },
      { title: 'Urgent Courier GTA', desc: 'Emergency documents and parcels, any time.', icon: 'Siren' },
    ],
    whatIs: { title: 'What is rush delivery?', body: ['Rush delivery is the fastest way to move a shipment: a driver is dispatched immediately and travels directly to the destination with no other stops.', 'It is built for emergencies such as missing parts, medical supplies and critical documents.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Guaranteed on-time', desc: 'We commit to a delivery window.', icon: 'BadgeCheck' },
      { title: 'Real-time tracking', desc: 'Live GPS from pick-up to drop.', icon: 'Navigation' },
      { title: 'Dedicated courier teams', desc: 'Drivers focused on urgent work.', icon: 'Users' },
      { title: 'Flexible scheduling', desc: 'Book now or plan ahead.', icon: 'CalendarClock' },
      { title: 'Direct non-stop transport', desc: 'No consolidation, no detours.', icon: 'MoveRight' },
      { title: 'Specialized handling', desc: 'Fragile and sensitive freight.', icon: 'PackageCheck' },
      { title: 'Smart route optimization', desc: 'Traffic-aware routing in real time.', icon: 'Route' },
    ],
    whyHeading: 'Why onpace', stats: commonStats,
    whyPoints: ['Proven on-time record', 'Tracking technology', 'Dedicated urgent fleet', 'Transparent pricing', '24/7 dispatch'],
    stepsHeading: 'How rush delivery works', steps: [
      { title: 'Call or book online', desc: 'Dispatch confirms availability immediately.' },
      { title: 'Courier dispatched', desc: 'The nearest driver is assigned.' },
      { title: 'Direct transport', desc: 'Non-stop to the destination.' },
      { title: 'Delivered & confirmed', desc: 'Proof of delivery sent instantly.' },
    ],
    audienceHeading: 'Industries & uses', audience: ['Manufacturing parts', 'Medical supplies', 'Retail replenishment', 'Emergency documents', 'Electronics'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Faster deliveries', desc: 'Often 2–3 hours door to door.', icon: 'Gauge' },
      { title: 'Direct process', desc: 'One driver, one destination.', icon: 'Crosshair' },
      { title: 'Transparent communication', desc: 'Updates at every step.', icon: 'MessageSquare' },
    ],
    faqs: [
      { q: 'How quickly can a rush courier be dispatched?', a: 'In most cases within minutes. Dispatch is available 24/7.' },
      { q: 'How is rush different from same-day?', a: 'Rush is direct with no other stops and typically arrives in 2–3 hours; same-day is delivered by end of day.' },
      ...f([3, 4]),
    ],
  },
  {
    slug: 'dedicated', path: '/dedicated-courier-service/', group: 'primary', name: 'Dedicated Courier Services', icon: 'UserCheck',
    h1: 'Dedicated Courier Service', meta: 'A driver and vehicle dedicated exclusively to your business — personal attention, secure handling and tailored planning.',
    sub: 'A courier and vehicle dedicated exclusively to your business, planned around your needs.',
    typesHeading: 'Dedicated offerings',
    types: [
      { title: 'Dedicated Freight', desc: 'Exclusive vehicles for your freight.', icon: 'Truck' },
      { title: 'Exclusive Delivery', desc: 'Your parcels only — no shared loads.', icon: 'Gem' },
      { title: 'Custom Delivery Solutions', desc: 'Routes and schedules built around you.', icon: 'SlidersHorizontal' },
      { title: 'Dedicated Delivery System', desc: 'A repeatable, managed delivery programme.', icon: 'Workflow' },
      { title: 'Exclusive Deliveries', desc: 'One-off exclusive runs for critical items.', icon: 'Star' },
      { title: 'Custom Freight Delivery', desc: 'Specialized equipment and handling.', icon: 'Boxes' },
    ],
    whatIs: { title: 'What is a dedicated courier service?', body: ['A dedicated courier service assigns a driver and vehicle exclusively to your business for a day, a route or a long-term contract.', 'You get consistency, familiarity with your products and direct communication — without sharing capacity with other customers.'] },
    featuresHeading: 'Why choose us', features: [
      { title: 'Personal attention', desc: 'The same driver who knows your business.', icon: 'HeartHandshake' },
      { title: 'Speed', desc: 'No stops for other customers.', icon: 'Gauge' },
      { title: 'Secure handling', desc: 'Controlled chain of custody.', icon: 'ShieldCheck' },
      { title: 'Technology', desc: 'Live tracking and proof of delivery.', icon: 'Cpu' },
      { title: 'Dedicated support', desc: 'A named account contact.', icon: 'Headset' },
    ],
    whyHeading: 'Proven at scale', stats: commonStats,
    whyPoints: ['Vetted driver network', 'Flexible fleet from sprinter vans to trucks', 'Predictable pricing', 'Tailored planning'],
    stepsHeading: 'How it works', steps: [
      { title: 'Request', desc: 'Tell us what you need to move.' },
      { title: 'Share details', desc: 'Volumes, locations, timing and handling.' },
      { title: 'Tailored planning', desc: 'We design the route and schedule.' },
      { title: 'Assign dedicated courier', desc: 'A driver and vehicle assigned to you.' },
      { title: 'Real-time tracking and communication', desc: 'Direct line to your driver and dispatch.' },
      { title: 'Delivery confirmation and feedback', desc: 'Proof of delivery and continuous improvement.' },
    ],
    audienceHeading: 'Industries', audience: ['Healthcare & Medical', 'Legal & Financial', 'Retail', 'Manufacturing', 'E-commerce'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Consistency', desc: 'Same driver, same standards.', icon: 'Repeat' },
      { title: 'Flexibility', desc: 'Scale up or down as demand changes.', icon: 'Scaling' },
      { title: 'Control', desc: 'You decide timing and handling.', icon: 'ToggleRight' },
    ],
    faqs: [
      { q: 'Can I hire a dedicated courier for a single day?', a: 'Yes — dedicated service works for a single run, a recurring route or a long-term contract.' },
      { q: 'What vehicles are available?', a: 'Cargo vans, box trucks, straight trucks and liftgate vehicles.' },
      ...f([4, 3]),
    ],
  },
  {
    slug: 'sortation', path: '/package-sortation-systems/', group: 'need', anchor: 'sortation', name: 'Sortation Services', icon: 'ScanBarcode',
    h1: 'Package Sortation Services', meta: 'Automated and manual parcel sortation, cross-docking and dispatch with real-time visibility.',
    sub: 'High-speed, accurate parcel sorting that scales with your volume.',
    typesHeading: 'Our sortation services',
    types: ['Parcel Processing', 'Automated Sortation', 'Manual Sorting', 'E-commerce Parcel Sorting', 'Distribution Centre Sortation', 'Cross-Docking & Consolidation', 'Integrated Warehouse & Sortation', 'Package Routing & Dispatch'].map((t) => ({ title: t, desc: `Professional ${t.toLowerCase()} built for speed and accuracy.`, icon: 'Boxes' })),
    whatIs: { title: 'Why sortation matters', body: ['Sortation is the heart of an efficient delivery network: every parcel is identified, grouped and routed to the right vehicle and destination.', 'Accurate sortation cuts transit time, reduces mis-deliveries and keeps your customers informed.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Precision & Accuracy', desc: 'Barcode-verified at every stage.', icon: 'Crosshair' },
      { title: 'Seamless Integration', desc: 'Connects to your WMS, OMS and carriers.', icon: 'Plug' },
      { title: 'High-Speed Processing', desc: 'Thousands of parcels per hour.', icon: 'Zap' },
      { title: 'Smart Adaptive Scalability', desc: 'Handle peaks without extra overhead.', icon: 'Scaling' },
    ],
    whyHeading: 'Why choose onpace', stats: [{ value: '100M+', label: 'Packages' }, { value: '10+', label: 'Ontario sites' }, { value: '99%', label: 'Accuracy' }, { value: '20+', label: 'Years' }],
    whyPoints: ['Cutting-edge technology', 'Customized solutions', 'Experienced team', 'Transparent reporting'],
    stepsHeading: 'Our sortation process', steps: [
      { title: 'Shipment receiving', desc: 'Inbound freight is checked in and staged.' },
      { title: 'Barcode scanning and verification', desc: 'Every parcel is scanned and validated.' },
      { title: 'Intelligent sortation', desc: 'Parcels routed by area code and service level.' },
      { title: 'Dispatch', desc: 'Loaded and handed to route drivers.' },
    ],
    audienceHeading: 'Who uses sortation', audience: ['E-commerce brands', 'Carriers and couriers', 'Retailers', '3PLs'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Fast processing', desc: 'Shorter dwell time.', icon: 'Timer' },
      { title: 'Scalability', desc: 'Peak-season ready.', icon: 'TrendingUp' },
      { title: 'Real-time visibility', desc: 'Status at every scan.', icon: 'Eye' },
    ],
    faqs: [
      { q: 'Do you offer automated and manual sortation?', a: 'Both. We choose the right mix for your parcel profile and volume.' },
      { q: 'Can you sort by area code?', a: 'Yes — area-code sorting and dispatch are core to our network.' },
      ...f([7, 3]),
    ],
  },
  {
    slug: 'final-mile', path: '/final-mile-delivery/', group: 'need', anchor: 'final-mile', name: 'Final Mile Delivery', icon: 'MapPinned',
    h1: 'Final Mile Delivery Services', meta: 'Final mile and last-mile delivery across the GTA with dedicated drivers, tracking and proof of delivery.',
    sub: 'The last leg is the one your customer remembers. We make it count.',
    typesHeading: 'Final mile delivery types',
    types: [
      { title: 'Residential', desc: 'Reliable home delivery with scheduling options.', icon: 'Home' },
      { title: 'B2B Last Mile', desc: 'Deliveries to businesses and job sites.', icon: 'Building2' },
      { title: 'Same-Day', desc: 'Order by 11 a.m., delivered today.', icon: 'Zap' },
      { title: 'Temperature-Controlled', desc: 'Cold-chain for sensitive goods.', icon: 'Snowflake' },
      { title: 'White Glove', desc: 'Inside delivery, assembly and cleanup.', icon: 'Sparkles' },
    ],
    whatIs: { title: 'What is final mile delivery?', body: ['Final mile is the last step of the supply chain: moving a parcel from the local hub to the customer’s door.', 'It is the most expensive and most visible leg, so quality and communication matter.'] },
    featuresHeading: 'Why choose us', features: [
      { title: 'Experience', desc: 'Two decades in last-mile.', icon: 'Award' },
      { title: 'GTA coverage', desc: 'Dense routes across the region.', icon: 'Map' },
      { title: 'Real-time tracking', desc: 'Customers see progress live.', icon: 'Navigation' },
      { title: 'Flexible options', desc: 'Time windows, evenings, weekends.', icon: 'CalendarClock' },
      { title: 'Vetted drivers', desc: 'Screened, trained and uniformed.', icon: 'UserCheck' },
      { title: 'Cost-effective', desc: 'Optimized routes lower cost per drop.', icon: 'BadgeDollarSign' },
    ],
    whyHeading: 'Trusted by top businesses', stats: commonStats,
    whyPoints: ['Dedicated drivers', 'Advanced technology', 'Flexible options', 'Customer satisfaction focus'],
    stepsHeading: 'Our process', steps: [
      { title: 'Shipment request', desc: 'Order via portal, API or phone.' },
      { title: 'Verification and planning', desc: 'We validate addresses and plan routes.' },
      { title: 'Pickup and dispatch', desc: 'Collected and dispatched to a driver.' },
      { title: 'Tracking activation', desc: 'Customers receive a live tracking link.' },
      { title: 'Transit and handling', desc: 'Careful handling en route.' },
      { title: 'Secure delivery with proof', desc: 'Signature or photo proof of delivery.' },
    ],
    audienceHeading: 'Who we deliver for', audience: ['Retailers', 'E-commerce brands', 'Furniture and appliance sellers', 'Healthcare providers'],
    benefitsHeading: 'Benefits of outsourcing final mile', benefits: [
      { title: 'Lower costs', desc: 'Avoid fleet and staffing overhead.', icon: 'PiggyBank' },
      { title: 'Faster delivery', desc: 'Optimized routes and local hubs.', icon: 'Gauge' },
      { title: 'Better customer experience', desc: 'Proactive updates and proof of delivery.', icon: 'Smile' },
    ],
    faqs: [
      { q: 'What is the difference between final mile and last mile?', a: 'They are used interchangeably — both describe delivery from the local hub to the end customer.' },
      { q: 'Do you offer delivery windows?', a: 'Yes. Customers can choose time windows, including evenings and weekends where available.' },
      ...f([3, 10]),
    ],
  },
  {
    slug: 'home', path: '/home-delivery-solutions/', group: 'need', anchor: 'home-delivery', name: 'Home Delivery', icon: 'Home',
    h1: 'Home Delivery Solutions', meta: 'Door-to-door residential and e-commerce home delivery across the GTA and Canada.',
    sub: 'Door-to-door delivery that customers trust, from the GTA to across Canada.',
    typesHeading: 'Home delivery services',
    types: [
      { title: 'Residential Home Delivery', desc: 'Careful delivery to homes and condos.', icon: 'Home' },
      { title: 'E-commerce Home Delivery', desc: 'GTA and Canada-wide e-commerce parcels.', icon: 'ShoppingBag' },
      { title: 'Parcel Delivery for Businesses', desc: 'Business-to-consumer parcel programs.', icon: 'Package' },
      { title: 'Last Mile', desc: 'GTA and Canada last-mile coverage.', icon: 'MapPin' },
    ],
    whatIs: { title: 'Home delivery, done properly', body: ['Home delivery means shipments arrive where your customers are, when they expect them. Our drivers are vetted, uniformed and trained to treat every home with care.', 'Customers get tracking links and proactive notifications from dispatch to doorstep.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Door-to-Door', desc: 'Pick-up to doorstep, handled end to end.', icon: 'DoorOpen' },
      { title: 'Real-Time Tracking', desc: 'Live status and ETA.', icon: 'Navigation' },
      { title: 'Flexible Scheduling', desc: 'Time windows that suit customers.', icon: 'CalendarClock' },
      { title: 'Secure Handling', desc: 'Careful, signed-for delivery.', icon: 'ShieldCheck' },
    ],
    whyHeading: 'Why choose onpace', stats: commonStats,
    whyPoints: ['GTA reliability', '24/7 support', 'Expert parcel handling', 'Tracking technology', 'Optimized last mile', 'Published performance metrics', 'Transparent pricing', 'E-commerce and residential expertise'],
    stepsHeading: 'How it works', steps: [
      { title: 'Book online or via integration', desc: 'Portal, API or store plug-in.' },
      { title: 'Verification and dispatch', desc: 'Address validation and route assignment.' },
      { title: 'Real-time transit tracking', desc: 'Live updates for you and your customer.' },
      { title: 'Delivery', desc: 'Handed over with proof of delivery.' },
    ],
    audienceHeading: 'Perfect for', audience: ['Online retailers', 'Furniture sellers', 'Subscription boxes', 'Local businesses'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Happy customers', desc: 'Accurate ETAs and polite drivers.', icon: 'Smile' },
      { title: 'Fewer failed deliveries', desc: 'Notifications and rescheduling.', icon: 'RotateCcw' },
      { title: 'Scalable', desc: 'Handle peaks with ease.', icon: 'TrendingUp' },
    ],
    faqs: [{ q: 'Do you deliver on weekends?', a: 'Weekend and evening delivery is available in many areas. Ask us for your postal codes.' }, ...f([3, 4, 7])],
  },
  {
    slug: 'ecommerce', path: '/ecommerce-delivery-solutions/', group: 'need', anchor: 'ecommerce-delivery', name: 'E-Commerce Delivery', icon: 'ShoppingCart',
    h1: 'E-Commerce Delivery Solutions', meta: 'Integrated e-commerce delivery for Shopify, WooCommerce and Magento with tracking, returns and scalable fulfilment.',
    sub: 'Speed, innovation, flexibility and professionalism for every online order.',
    typesHeading: 'E-commerce shipping options',
    types: [
      { title: 'Expedited', desc: 'Fast shipping that wins checkout conversions.', icon: 'Rocket' },
      { title: 'Last-Mile', desc: 'Premium last-mile with tracking.', icon: 'MapPin' },
      { title: 'Standard', desc: 'Cost-effective e-commerce shipping.', icon: 'Package' },
    ],
    whatIs: { title: 'What is e-commerce delivery?', body: ['E-commerce delivery covers everything between "Place order" and "Delivered": integration, fulfilment, sortation, last mile and returns.', 'We plug into your storefront and handle the physical side so you can focus on selling.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Automated Shipping Notifications', desc: 'Customers stay informed automatically.', icon: 'BellRing' },
      { title: 'Simplified Returns Management', desc: 'Easy reverse logistics.', icon: 'Undo2' },
      { title: 'Real-Time Order Tracking', desc: 'Branded tracking experience.', icon: 'Navigation' },
      { title: 'Customizable Shipping Options', desc: 'Offer the speeds your customers want.', icon: 'SlidersHorizontal' },
      { title: 'Scalable Fulfillment Infrastructure', desc: 'From start-up to peak season.', icon: 'Scaling' },
      { title: 'Secure Handling', desc: 'Careful, tracked handling.', icon: 'ShieldCheck' },
    ],
    whyHeading: 'Why choose us', stats: [{ value: '20+', label: 'Years' }, { value: '99%+', label: 'On-time' }, { value: '100MM+', label: 'Packages' }, { value: '5,000+', label: 'Reviews' }],
    whyPoints: ['GTA-wide coverage', 'Technology-driven operations', 'Dedicated onboarding', 'Transparent reporting'],
    stepsHeading: 'E-commerce workflow', steps: [
      { title: 'Order intake and platform integration', desc: 'Orders flow in from your store.' },
      { title: 'Inventory receiving', desc: 'Stock checked in and put away.' },
      { title: 'Pick, pack and QA', desc: 'Accurate picking with quality checks.' },
      { title: 'Automated sortation and linehaul', desc: 'Sorted and moved to the right hub.' },
      { title: 'Last mile', desc: 'Delivered to the customer.' },
      { title: 'Tracking and confirmation', desc: 'Proof of delivery and notifications.' },
    ],
    audienceHeading: 'Platforms we integrate with', audience: ['Shopify', 'WooCommerce', 'Magento', 'Custom APIs'],
    benefitsHeading: 'Measurable benefits', benefits: [
      { title: 'Higher conversion', desc: 'Faster delivery options at checkout.', icon: 'TrendingUp' },
      { title: 'Fewer support tickets', desc: 'Proactive tracking updates.', icon: 'MessageSquareOff' },
      { title: 'Lower cost per order', desc: 'Optimized routes and sortation.', icon: 'PiggyBank' },
    ],
    faqs: [
      { q: 'Which platforms do you integrate with?', a: 'Shopify, WooCommerce, Magento and custom APIs.' },
      { q: 'Do you generate shipping labels?', a: 'Yes, automatically from your connected store or API orders.' },
      { q: 'How are returns handled?', a: 'We manage return pick-ups, consolidation and restocking as part of reverse logistics.' },
    ],
  },
  {
    slug: 'mid-mile', path: '/mid-mile-delivery-services/', group: 'need', anchor: 'mid-mile', name: 'Mid-Mile Delivery', icon: 'Route',
    h1: 'Mid-Mile Delivery Services', meta: 'Warehouse to distribution centre to retail store: dedicated fleet, cross-docking and optimized routes.',
    sub: 'Clearing mid-mile barriers between your warehouse, distribution centres and stores.',
    typesHeading: 'Mid-mile services',
    types: [
      { title: 'Warehouse-to-Distribution Centre', desc: 'Scheduled linehaul between facilities.', icon: 'Warehouse' },
      { title: 'Distribution Centre-to-Retail Store', desc: 'Store replenishment, including tailgate and mall delivery.', icon: 'Store' },
      { title: 'Inter-Facility Logistics', desc: 'Move inventory between your own sites.', icon: 'ArrowLeftRight' },
    ],
    whatIs: { title: 'What is mid-mile delivery?', body: ['Mid-mile covers the movement of goods between warehouses, distribution centres and stores — after the first mile and before the last.', 'We offer LTL, tailgate and mall delivery with a dedicated, flexible fleet.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Dedicated Fleet Management', desc: 'Vehicles and drivers allocated to you.', icon: 'Truck' },
      { title: 'Cross-Docking & Consolidation', desc: 'Fewer touches, faster flow.', icon: 'Combine' },
      { title: 'Optimized Routes', desc: 'Lower mileage and cost.', icon: 'Route' },
      { title: 'Real-Time Visibility', desc: 'Track every load.', icon: 'Eye' },
      { title: 'Scalability', desc: 'Add capacity during peaks.', icon: 'Scaling' },
      { title: 'Secure Handling and Compliance', desc: 'Compliant, audited processes.', icon: 'ShieldCheck' },
    ],
    whyHeading: 'Why trust us', stats: commonStats,
    whyPoints: ['20+ years of experience', '10+ Ontario sites', 'Cube vans to tractor-trailers', 'Transparent pricing', 'Dedicated account managers', 'Technology-driven tracking', 'Safety-first culture', 'Proven peak-season performance'],
    stepsHeading: 'Process', steps: [
      { title: 'Inbound processing', desc: 'Freight received and verified.' },
      { title: 'Automated sortation', desc: 'Sorted by destination.' },
      { title: 'Quality control and dispatch prep', desc: 'Checked and staged for loading.' },
      { title: 'Load planning and transport', desc: 'Optimized loads on scheduled routes.' },
    ],
    audienceHeading: 'Who we serve', audience: ['Retailers', 'Manufacturers', '3PLs', 'Distributors'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Lower freight cost', desc: 'Consolidation and route optimization.', icon: 'PiggyBank' },
      { title: 'Reliable replenishment', desc: 'Stores stay stocked.', icon: 'PackageCheck' },
      { title: 'Full visibility', desc: 'Know where every pallet is.', icon: 'Eye' },
    ],
    faqs: [{ q: 'Do you offer LTL and tailgate delivery?', a: 'Yes — LTL, tailgate and mall delivery are core mid-mile services.' }, ...f([8, 3, 4])],
  },
  {
    slug: 'white-glove', path: '/white-glove-delivery-services/', group: 'need', anchor: 'white-glove', name: 'White-Glove Services', icon: 'Sparkles',
    h1: 'White Glove Delivery Services', meta: 'Premium white-glove delivery: inside placement, assembly, crating, installation and debris removal.',
    sub: 'Premium handling from pick-up to placement, assembly and cleanup.',
    typesHeading: 'White glove offerings',
    types: [
      { title: 'Fragile Items', desc: 'Art, glass, antiques and electronics.', icon: 'Wine' },
      { title: 'High-Value Goods', desc: 'Secure, trackable transport.', icon: 'Gem' },
      { title: 'Specialty Items', desc: 'Mattresses, furniture and oversized goods.', icon: 'Armchair' },
    ],
    whatIs: { title: 'What is white glove delivery?', body: ['White glove delivery goes beyond the doorstep. Our team brings your item inside, places it in the room of choice, assembles it and removes the packaging.', 'What’s included: inside delivery and placement, assembly and installation, custom packing and crating, and debris removal.'] },
    featuresHeading: 'Top features', features: [
      { title: 'Flexible scheduling', desc: 'Appointment windows that suit you.', icon: 'CalendarClock' },
      { title: 'Inside delivery and placement', desc: 'Door-to-room service.', icon: 'DoorOpen' },
      { title: 'Custom packing and crating', desc: 'Protection tailored to the item.', icon: 'Box' },
      { title: 'Expert handling', desc: 'Trained two-person crews.', icon: 'Hand' },
      { title: 'End-to-end solutions', desc: 'One partner from pick-up to cleanup.', icon: 'Workflow' },
      { title: 'Secure and trackable', desc: 'Tracking and proof of delivery.', icon: 'ShieldCheck' },
    ],
    whyHeading: 'Why onpace', stats: [{ value: '20', label: 'Years of experience' }, { value: '5,000+', label: 'Reviews' }, { value: '100M', label: 'Package goal' }, { value: '10+', label: 'Ontario sites' }],
    whyPoints: ['Expert assembly', 'Flexible scheduling', 'Care with sensitive products', 'Aligned with your brand values'],
    stepsHeading: 'Our process', steps: [
      { title: 'Planning', desc: 'We assess the item, access and timing.' },
      { title: 'Packing/crating', desc: 'Protective packing as required.' },
      { title: 'Pickup and transport', desc: 'Secure transport by trained crews.' },
      { title: 'Door-to-room delivery', desc: 'Placed where you want it.' },
      { title: 'Assembly and installation', desc: 'Ready to use on arrival.' },
      { title: 'Debris removal and cleanup', desc: 'Packaging taken away.' },
    ],
    audienceHeading: 'Who uses white glove', audience: ['Furniture retailers', 'Mattress brands', 'Art and antiques', 'Medical equipment'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Premium experience', desc: 'Reflects well on your brand.', icon: 'Crown' },
      { title: 'Fewer damage claims', desc: 'Trained handling reduces risk.', icon: 'ShieldCheck' },
      { title: 'Less hassle', desc: 'Customers do not lift a finger.', icon: 'ThumbsUp' },
    ],
    faqs: [{ q: 'Do you assemble furniture?', a: 'Yes. Assembly and installation are part of our white-glove process.' }, { q: 'Can you remove packaging?', a: 'Yes, debris removal and cleanup are included.' }, ...f([3, 4])],
  },
  {
    slug: 'warehousing', path: '/warehousing-distribution-services/', group: 'need', anchor: 'warehousing', name: 'Warehousing and Distribution', icon: 'Warehouse',
    h1: 'Warehousing & Distribution Services', meta: 'Flexible 3PL warehousing, inventory management, cross-docking and pick, pack and ship in Ontario.',
    sub: 'Scalable 3PL warehousing and distribution built around your inventory.',
    typesHeading: 'Services',
    types: [
      { title: 'Package Distribution', desc: 'Regional distribution to customers and stores.', icon: 'Send' },
      { title: '3PL Logistics', desc: 'Outsourced logistics management.', icon: 'Handshake' },
      { title: 'Warehousing', desc: 'Secure, climate-controlled storage.', icon: 'Warehouse' },
    ],
    whatIs: { title: 'Why smart brands choose us', body: ['Our warehousing network integrates storage, fulfilment and delivery under one roof so inventory never has to change hands between providers.', 'Brands report up to 30% cost reduction and 98% on-time shipment performance.'] },
    featuresHeading: 'Key features', features: [
      { title: 'Cross-Docking', desc: 'Move freight without storing it.', icon: 'Combine' },
      { title: 'Inventory Management System (WMS)', desc: 'Real-time stock visibility.', icon: 'Database' },
      { title: 'Pick/Pack/Ship', desc: 'Accurate same-day fulfilment.', icon: 'PackageCheck' },
      { title: 'Flexible Storage', desc: 'Pallet, shelf or bin; short or long term.', icon: 'Layers' },
    ],
    whyHeading: 'Results that matter', stats: [{ value: '30%', label: 'Cost reduction' }, { value: '98%', label: 'On-time shipment' }, { value: '20+', label: 'Years' }, { value: '10+', label: 'Ontario sites' }],
    whyPoints: ['Advanced technology', 'Transparent pricing', 'Supply-chain experts', 'Flexible contract terms'],
    stepsHeading: 'Process', steps: [
      { title: 'Inbound receiving', desc: 'Goods received, counted and inspected.' },
      { title: 'Secure, climate-controlled storage', desc: 'Stored in WMS-tracked locations.' },
      { title: 'Order processing', desc: 'Orders picked, packed and checked.' },
      { title: 'Outbound distribution', desc: 'Shipped by our network or your carrier.' },
    ],
    audienceHeading: 'Who we serve', audience: ['E-commerce brands', 'Manufacturers', 'Retailers', 'Importers'],
    benefitsHeading: 'Benefits', benefits: [
      { title: 'Lower overhead', desc: 'No lease or staffing commitments.', icon: 'PiggyBank' },
      { title: 'Faster fulfilment', desc: 'Close to Ontario customers.', icon: 'Gauge' },
      { title: 'Scalable space', desc: 'Grow or shrink on demand.', icon: 'Scaling' },
      { title: 'Technology-led', desc: 'Live inventory and reporting.', icon: 'Cpu' },
      { title: 'Single provider', desc: 'Storage through delivery.', icon: 'Link' },
      { title: 'Accuracy', desc: '98% on-time shipping.', icon: 'BadgeCheck' },
    ],
    faqs: [{ q: 'Do you offer short-term storage?', a: 'Yes. Storage terms are flexible and scale with your inventory.' }, ...f([1, 3, 4])],
  },
]

export const byPath = (p: string) => services.find((s) => s.path === p)
export const primary = services.filter((s) => s.group === 'primary')
export const need = services.filter((s) => s.group === 'need')
