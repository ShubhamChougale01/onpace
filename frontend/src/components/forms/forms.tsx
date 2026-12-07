import { useLocation } from 'react-router-dom'
import { SERVICE_OPTIONS } from '../../lib/formSchemas'
import { Input, Select, Textarea } from '../ui'
import { FormFrame } from './FormFrame'
import { useFormSubmit } from './useFormSubmit'

export function QuoteForm() {
  const { pathname } = useLocation()
  const form = useFormSubmit('quote', {
    name: '', email: '', moving_from: '', moving_to: '', message: '', website: '',
    // hidden tracking fields (spec: page + referrer)
    source_page: pathname, referrer: typeof document === 'undefined' ? '' : document.referrer,
  })
  return (
    <FormFrame form={form} submitLabel="Request Quote">
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="Name" required autoComplete="name" {...form.field('name')} />
        <Input label="Email" required type="email" autoComplete="email" {...form.field('email')} />
        <Input label="Moving from" required autoComplete="off" {...form.field('moving_from')} />
        <Input label="Moving to" required autoComplete="off" {...form.field('moving_to')} />
      </div>
      <Textarea label="Message" {...form.field('message')} />
    </FormFrame>
  )
}

export function ContactForm() {
  const form = useFormSubmit('contact', {
    first_name: '', last_name: '', email: '', phone: '', organization: '', request: '', website: '',
  })
  return (
    <FormFrame form={form} submitLabel="Send Message">
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="First name" required autoComplete="given-name" {...form.field('first_name')} />
        <Input label="Last name" required autoComplete="family-name" {...form.field('last_name')} />
        <Input label="Email" required type="email" autoComplete="email" {...form.field('email')} />
        <Input label="Phone" required type="tel" autoComplete="tel" {...form.field('phone')} />
      </div>
      <Input label="Business / organization" autoComplete="organization" {...form.field('organization')} />
      <Textarea label="Request" required {...form.field('request')} />
    </FormFrame>
  )
}

export function FeedbackForm() {
  const form = useFormSubmit('feedback', {
    first_name: '', last_name: '', email: '', subject: '', message: '', website: '',
  })
  return (
    <FormFrame form={form} submitLabel="Send Feedback">
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="First name" required autoComplete="given-name" {...form.field('first_name')} />
        <Input label="Last name" required autoComplete="family-name" {...form.field('last_name')} />
      </div>
      <Input label="Email" required type="email" autoComplete="email" {...form.field('email')} />
      <Input label="Subject" required {...form.field('subject')} />
      <Textarea label="Comment or message" required {...form.field('message')} />
    </FormFrame>
  )
}

export function FreightForm() {
  const form = useFormSubmit('freight', {
    name: '', email: '', phone: '', organization: '', pickup: '', dropoff: '', weight: '', service: '', notes: '',
    website: '',
  })
  return (
    <FormFrame form={form} submitLabel="Request Freight Quote">
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="Name" required autoComplete="name" {...form.field('name')} />
        <Input label="Email" required type="email" autoComplete="email" {...form.field('email')} />
        <Input label="Phone" required type="tel" autoComplete="tel" {...form.field('phone')} />
        <Input label="Business / organization" autoComplete="organization" {...form.field('organization')} />
        <Input label="Pickup location" required hint="City or full address" {...form.field('pickup')} />
        <Input label="Drop-off location" required hint="City or full address" {...form.field('dropoff')} />
        <Input label="Weight" required hint="e.g. 1,200 lb or 540 kg" {...form.field('weight')} />
        <Select label="Service" required {...form.field('service')}>
          <option value="">Select a service…</option>
          {SERVICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Select>
      </div>
      <Textarea label="Notes" {...form.field('notes')} />
    </FormFrame>
  )
}
