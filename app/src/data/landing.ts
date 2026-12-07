import type { ServiceData } from './services'
import { generalFaqs } from './faqs'

const stats = [{ value: '100M+', label: 'Packages delivered' }, { value: '99.8%', label: 'On-time performance' }, { value: '20+', label: 'Years of excellence' }, { value: '10+', label: 'Ontario sites' }]
const areas = ['Toronto (416)', 'Mississauga / Brampton (905 West)', 'West GTA', 'North GTA', 'East GTA', 'Hamilton corridor']

export const landing: ServiceData[] = [
  {
    slug: 'flowers', path: '/flower-delivery-toronto/', group: 'landing', name: 'Flower Delivery Toronto', icon: 'Flower2',
    h1: 'Flower Delivery Toronto — Same-Day Delivery for Florists', meta: 'Same-day flower delivery in Toronto and the GTA for florists, gifting companies and online flower shops.',
    sub: 'Flower delivery, not floristry. You create the arrangement — we get it there fresh, on time and tracked.',
    typesHeading: 'Who we deliver for',
    types: [
      { title: 'Florists', desc: 'Studio pick-up and scheduled-window delivery.', icon: 'Flower2' },
      { title: 'Corporate gifting', desc: 'Branded gifts delivered across offices.', icon: 'Gift' },
      { title: 'Gift boxes & subscriptions', desc: 'Recurring routes for subscription brands.', icon: 'Package' },
      { title: 'Online shops', desc: 'Integrated order intake and tracking.', icon: 'ShoppingBag' },
      { title: 'Event & wedding florists', desc: 'Time-critical event delivery.', icon: 'PartyPopper' },
    ],
    whatIs: { title: 'What onpace does — and does not do', body: ['We provide same-day flower delivery for florists and flower businesses across Toronto and the GTA. Our drivers are trained to handle delicate arrangements.'] },
    scope: { does: ['Pick up finished arrangements from your studio', 'Deliver same day in scheduled windows', 'Provide live tracking and proof of delivery', 'Handle delicate items carefully'], doesNot: ['Design or create arrangements', 'Sell flowers or take consumer orders', 'Source stems or supplies'] },
    featuresHeading: 'Why florists partner with us', features: [
      { title: 'Careful handling', desc: 'Upright, protected transport for delicate arrangements.', icon: 'HeartHandshake' },
      { title: 'Same-day capacity', desc: 'Peak-day readiness for Valentine’s and Mother’s Day.', icon: 'Zap' },
      { title: 'Live tracking', desc: 'Your customers always know where their flowers are.', icon: 'Navigation' },
    ],
    whyHeading: 'Differentiators', stats, whyPoints: ['Vetted, uniformed drivers', 'Scheduled-window delivery', 'Real-time support', 'Peak-season scalability'],
    stepsHeading: 'How it works', steps: [
      { title: 'Setup and onboarding', desc: 'Create your partner account.' },
      { title: 'Submit orders', desc: 'Online, by integration or by phone.' },
      { title: 'Studio pickup', desc: 'Drivers collect from your studio.' },
      { title: 'Live tracking', desc: 'Follow every delivery.' },
      { title: 'Delivery and confirmation', desc: 'Proof of delivery captured.' },
      { title: 'Real-time support', desc: 'Dispatch on hand for exceptions.' },
    ],
    audienceHeading: 'Service areas', audience: areas, benefitsHeading: 'Benefits', benefits: [
      { title: 'Fresher arrivals', desc: 'Shorter transit time.', icon: 'Leaf' },
      { title: 'Fewer complaints', desc: 'Tracked, on-time delivery.', icon: 'Smile' },
      { title: 'Scale for peaks', desc: 'Extra drivers when you need them.', icon: 'TrendingUp' },
    ],
    faqs: [{ q: 'Do you design or sell flowers?', a: 'No. We are a delivery partner for florists — you create and sell, we deliver.' }, { q: 'Do you offer same-day flower delivery?', a: 'Yes, across Toronto and the GTA with scheduled windows.' }, generalFaqs[3], generalFaqs[4]],
  },
  {
    slug: 'trees', path: '/christmas-tree-delivery-toronto/', group: 'landing', name: 'Christmas Tree Delivery Toronto', icon: 'TreePine',
    h1: 'Christmas Tree Delivery Toronto', meta: 'Seasonal Christmas tree delivery for farms, lots, garden centres and online sellers across Toronto and the GTA.',
    sub: 'Seasonal delivery for tree farms, lots, garden centres and online sellers — scheduled windows, proof of delivery.',
    typesHeading: 'Who we deliver for',
    types: [
      { title: 'Tree farms', desc: 'Direct-to-customer delivery from the farm.', icon: 'TreePine' },
      { title: 'Tree lots', desc: 'Pop-up lots with delivery add-ons.', icon: 'Store' },
      { title: 'Garden centres', desc: 'Extend your reach beyond the parking lot.', icon: 'Flower' },
      { title: 'Online sellers', desc: 'Integrated order submission and tracking.', icon: 'ShoppingBag' },
      { title: 'Corporate / commercial', desc: 'Offices, condos and commercial buildings.', icon: 'Building2' },
    ],
    whatIs: { title: 'What onpace handles — and what we do not', body: ['We handle pick-up, transport and delivery of trees you have sold, including same-day options during the season.'] },
    scope: { does: ['Pick up bagged or netted trees', 'Deliver in scheduled windows', 'Provide proof of delivery', 'Manage delivery exceptions'], doesNot: ['Sell or source trees', 'Set up or decorate trees', 'Remove old trees'] },
    featuresHeading: 'Why retailers partner with us', features: [
      { title: 'Peak-season capacity', desc: 'Extra vehicles for December.', icon: 'Truck' },
      { title: 'Scheduled windows', desc: 'Customers choose when to be home.', icon: 'CalendarClock' },
      { title: 'Exception management', desc: 'Missed delivery? We reschedule fast.', icon: 'LifeBuoy' },
    ],
    whyHeading: 'Trusted seasonal delivery', stats, whyPoints: ['Bulky-item experience', 'Vetted drivers', 'Live tracking', 'Proof of delivery'],
    stepsHeading: 'How it works', steps: [
      { title: 'Partner account setup', desc: 'We onboard you in a day.' },
      { title: 'Order submission', desc: 'Submit orders online or via integration.' },
      { title: 'Pickup', desc: 'Drivers collect from your lot or farm.' },
      { title: 'Scheduled-window delivery', desc: 'Delivered in the customer’s chosen window.' },
      { title: 'Proof of delivery', desc: 'Photo or signature captured.' },
      { title: 'Exception management', desc: 'Issues handled proactively.' },
    ],
    audienceHeading: 'Coverage', audience: areas, benefitsHeading: 'Benefits', benefits: [
      { title: 'More sales', desc: 'Offer delivery at checkout.', icon: 'TrendingUp' },
      { title: 'No fleet needed', desc: 'Skip seasonal hiring.', icon: 'Users' },
      { title: 'Happy customers', desc: 'Trees arrive on time.', icon: 'Smile' },
    ],
    faqs: [{ q: 'Do you set up or remove trees?', a: 'No. We deliver trees you have sold; set-up and removal are not included.' }, { q: 'Is same-day delivery available?', a: 'Yes, during the season and subject to cut-off times.' }, generalFaqs[3], generalFaqs[4]],
  },
]
