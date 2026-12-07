import { Phone } from 'lucide-react'
import { QuoteSection } from '../components/forms/QuoteSection'
import { ContactForm, FeedbackForm } from '../components/forms/forms'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { Section } from '../components/ui'
import { useSite } from '../hooks/queries'
import { FALLBACK_CONTACT } from '../lib/contact'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.contact)!

export default function ContactPage() {
  const { data } = useSite()
  const c = { ...FALLBACK_CONTACT, ...(data?.contact ?? {}) }
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Let's simplify your logistics journey</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Questions, quotes or feedback — we are here. Call{' '}
          <a className="font-semibold text-link underline" href={c.phoneHref}>{c.phone}</a> or use a form below.
        </p>
      </div>
      <Section id="contact-form" title="Allow us to reach out to you" intro="Share a few details and the right person will get back to you.">
        <div className="max-w-3xl rounded-xl2 border border-line-soft bg-surface p-6 sm:p-8"><ContactForm /></div>
      </Section>
      <QuoteSection />
      <Section id="feedback" title="Tell us about your experience" intro="Complaints, suggestions and compliments all reach our service team.">
        <div className="max-w-3xl rounded-xl2 border border-line-soft bg-surface p-6 sm:p-8"><FeedbackForm /></div>
      </Section>
      <Section id="hr" title="Contact HR & recruitment">
        <p className="flex items-center gap-2 text-muted">
          <Phone size={18} aria-hidden="true" />
          <a className="font-semibold text-link underline" href={`tel:${c.hr.replace(/\D/g, '')}`}>{c.hr}</a>
        </p>
      </Section>
    </>
  )
}
