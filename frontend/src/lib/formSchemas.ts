import { z } from 'zod'

/** Client mirror of backend/app/schemas/forms.py (rules table: doc/prototype/05-forms-submissions/spec.md). */
export const SERVICE_OPTIONS = [
  { value: 'ltl', label: 'LTL (less than truckload)' },
  { value: 'ftl', label: 'FTL (full truckload)' },
  { value: 'expedited', label: 'Expedited / rush' },
  { value: 'dedicated', label: 'Dedicated courier' },
  { value: 'warehousing', label: 'Warehousing & distribution' },
  { value: 'other', label: 'Other' },
] as const

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/
const PHONE_RE = /^[0-9+()\-.\s]{7,40}$/

const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`)
const optional = (label: string, max: number) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer`).default('')
const email = required('Email', 254).refine((v) => EMAIL_RE.test(v), 'Enter a valid email address')
const phone = required('Phone', 40).refine(
  (v) => PHONE_RE.test(v) && v.replace(/\D/g, '').length >= 7,
  'Enter a valid phone number',
)

/** Honeypot: must stay empty. Humans never see it. */
const website = z.string().max(500).default('')

export const quoteSchema = z.object({
  name: required('Name', 120),
  email,
  moving_from: required('Moving from', 200),
  moving_to: required('Moving to', 200),
  message: optional('Message', 4000),
  source_page: z.string().max(300).default(''),
  referrer: z.string().max(500).default(''),
  website,
})

export const contactSchema = z.object({
  first_name: required('First name', 80),
  last_name: required('Last name', 80),
  email,
  phone,
  organization: optional('Organization', 160),
  request: required('Request', 4000),
  website,
})

export const feedbackSchema = z.object({
  first_name: required('First name', 80),
  last_name: required('Last name', 80),
  email,
  subject: required('Subject', 200),
  message: required('Message', 4000),
  website,
})

export const freightSchema = z.object({
  name: required('Name', 120),
  email,
  phone,
  organization: optional('Organization', 160),
  pickup: required('Pickup location', 200),
  dropoff: required('Drop-off location', 200),
  weight: required('Weight', 60),
  service: z.enum(SERVICE_OPTIONS.map((o) => o.value) as [string, ...string[]], { error: 'Choose a service' }),
  notes: optional('Notes', 4000),
  website,
})

export type FormKind = 'quote' | 'contact' | 'feedback' | 'freight'
export const schemas = { quote: quoteSchema, contact: contactSchema, feedback: feedbackSchema, freight: freightSchema }
export type QuoteValues = z.input<typeof quoteSchema>
export type ContactValues = z.input<typeof contactSchema>
export type FeedbackValues = z.input<typeof feedbackSchema>
export type FreightValues = z.input<typeof freightSchema>

/** Zod issues → { field: first message }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const i of error.issues) {
    const k = String(i.path[0] ?? 'form')
    if (!(k in out)) out[k] = i.message
  }
  return out
}
