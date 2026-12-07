export type Item = { title: string; desc: string; icon?: string }
export type SiteContact = {
  name: string; tagline: string; phone: string; phoneHref: string; email: string; hr?: string; payroll?: string
  addressLine: string; addressCity: string; mapUrl: string
}
export type ExplorerTab = { id: string; label: string; items: { title: string; desc: string; to: string }[] }
export type HomeContent = {
  advantage: Item[]; proven: Item[]; how_it_works: Item[]
  explorer: { tabs: ExplorerTab[] }
  mile: Item[]; mile_links: string[]
}
export type AboutContent = {
  does: Item[]; serve: string[]; coverage: { t: string; d: string }[]; advantage_blocks: Item[]
}
export type CareersContent = {
  values: string[]; intro: string; mission: string; vision: string; benefits: Item[]; why_join: string[]
}
export type Site = {
  contact: SiteContact
  socials: { facebook: string; linkedin: string; instagram: string }
  stats: { home: Stat[]; about: Stat[]; illustrative: boolean }
  home: HomeContent
  about: AboutContent
  awards: { title: string; body: string }
  careers: CareersContent
  trusted_by: string[]
  timeline: { items: { year: string; text: string }[]; illustrative: boolean }
  [key: string]: unknown
}
export type ServiceLink = { slug: string; path: string; icon: string; nav_title: string }
export type ServiceGroup = { slug: string; title: string; services: ServiceLink[] }
export type ServiceSummary = ServiceLink & { group: string; summary: string }
export type Heading<T> = { heading: string; items: T[] }
export type Stat = { value: string; label: string }
export type ServiceSections = {
  types: Heading<Item>
  explainer: { title: string; body: string[] }
  features: Heading<Item>
  why_stats: { heading: string; stats: Stat[]; points: string[] }
  steps: Heading<Item>
  industries: Heading<string>
  benefits: Heading<Item>
  coverage: { does: string[]; doesNot: string[] } | null
}
export type Faq = { id: number; question: string; answer: string; scope: string }
export type Service = ServiceSummary & {
  hero_title: string; hero_sub: string; meta_title: string; meta_desc: string
  sections: ServiceSections; faqs: Faq[]
}
export type Industry = { slug: string; title: string; icon: string; blurb: string; bullets: Item[] }
export type PolicySub = { title: string; body: string }
export type PolicyDownload = { label: string; file: string }
export type PolicySection = {
  id: string; title: string; body?: string[]; bullets?: string[]; subs?: PolicySub[]; downloads?: PolicyDownload[]
}
export type Policy = { slug: string; title: string; body: { meta: string; intro: string; note: string | null; sections: PolicySection[] } }
export type Author = { name: string; bio: string }
export type PostSummary = { slug: string; title: string; excerpt: string; category: string; published_at: string; cover_alt: string; author: Author }
export type Post = PostSummary & { body: string }
export type PostPage = { items: PostSummary[]; page: number; page_size: number; total: number; categories: string[] }
export type Job = { id: number; title: string; location: string; type: string; description: string; apply_email: string }
export type Jobs = { items: Job[]; empty_state: boolean }
export type ShipmentEvent = { status: string; location: string; note: string; occurred_at: string }
export type Shipment = { tracking_no: string; status: string; origin: string; destination: string; eta: string | null; events: ShipmentEvent[] }
export type AuthUser = { id: number; email: string; name: string; role: 'admin' | 'customer' }

export type SubmissionType = 'quote' | 'contact' | 'feedback' | 'freight'
export type SubmissionStatus = 'new' | 'read' | 'done'
export type Submission = { id: number; status: SubmissionStatus; created_at: string } & Record<string, string | number | null>
export type SubmissionPage = { type: SubmissionType; items: Submission[]; page: number; page_size: number; total: number }
export type AdminPost = {
  id: number; slug: string; title: string; excerpt: string; body: string; category: string
  author_id: number; author_name: string; published_at: string; cover_alt: string; status: 'draft' | 'published'
}
export type AdminJob = {
  id: number; title: string; location: string; type: string; description: string; apply_email: string; is_open: boolean
}
export type AdminAuthor = { id: number; name: string }
export type AdminSummary = {
  submissions: Record<SubmissionType, { total: number; new: number }>
  posts: { published: number; draft: number }
  jobs: { open: number; closed: number }
}
