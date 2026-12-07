import { Link } from 'react-router-dom'
import { Phone, LogIn, FileText } from 'lucide-react'
import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'
import { DynamicForm, type FieldDef } from '../components/forms'
import { site } from '../data/site'

const reach: FieldDef[] = [
  { name: 'first', label: 'First name', required: true, autoComplete: 'given-name' },
  { name: 'last', label: 'Last name', required: true, autoComplete: 'family-name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'org', label: 'Business/Organization', autoComplete: 'organization' },
  { name: 'request', label: 'Request', type: 'textarea', required: true },
]
const feedback: FieldDef[] = [
  { name: 'first', label: 'First name', required: true, autoComplete: 'given-name' },
  { name: 'last', label: 'Last name', required: true, autoComplete: 'family-name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'subject', label: 'Subject', required: true },
  { name: 'message', label: 'Comment or Message', type: 'textarea', required: true },
]

export default function Contact() {
  useSeo('Contact Us', 'Contact onpace: call 1-905-813-2188, request a quote, or tell us about your experience.')
  return (
    <>
      <PageHero title="Let's simplify your logistics journey" sub="Call 1-905-813-2188 or send us a message — we respond quickly." trail={[{ label: 'Contact Us' }]}>
        <a href={site.phoneHref} className="btn btn-accent"><Phone className="h-4 w-4" aria-hidden />Contact &amp; Support</a>
        <Link to="/customer-login/" className="btn btn-light"><LogIn className="h-4 w-4" aria-hidden />Customer Login</Link>
        <a href="#quote" className="btn btn-light"><FileText className="h-4 w-4" aria-hidden />Get a Quote</a>
      </PageHero>
      <div className="container-x section grid gap-10 lg:grid-cols-5">
        <section id="quote" aria-labelledby="c1" className="card lg:col-span-3 !p-8">
          <h2 id="c1" className="text-2xl font-bold">Allow Us to Reach Out to You</h2>
          <p className="mb-6 mt-2 text-muted">Fields marked * are required.</p>
          <DynamicForm id="reach" fields={reach} submit="Send Request" />
        </section>
        <aside className="space-y-6 lg:col-span-2" aria-label="Contact details">
          <div className="card"><h2 className="text-xl font-bold">Contact HR &amp; Recruitment</h2><p className="mt-2 text-muted">For careers and payroll questions.</p>
            <p className="mt-3 font-bold"><a className="text-link" href="tel:+12898144900">{site.hr}</a></p></div>
          <div className="card"><h2 className="text-xl font-bold">Head office</h2><address className="mt-2 not-italic text-muted">{site.addressLine}<br />{site.addressCity}</address>
            <a className="mt-3 inline-block font-bold text-link" href={`tel:+19058132188`}>{site.phone}</a></div>
        </aside>
        <section id="feedback" aria-labelledby="c2" className="card lg:col-span-5 !p-8">
          <h2 id="c2" className="text-2xl font-bold">Tell Us About Your Experience</h2>
          <p className="mb-6 mt-2 text-muted">Complaints and suggestions help us improve.</p>
          <DynamicForm id="fb" fields={feedback} submit="Submit Feedback" />
        </section>
      </div>
    </>
  )
}
