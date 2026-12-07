import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Chips, IconCards } from '../components/content/blocks'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Hero, Loading, Section } from '../components/ui'
import { useSite } from '../hooks/queries'
import { FALLBACK_CONTACT } from '../lib/contact'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.careers)!
const cta = 'inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:brightness-105'

export default function Careers() {
  const q = useSite()
  const d = q.data
  const c = { ...FALLBACK_CONTACT, ...(d?.contact ?? {}) }
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <Hero
        title="Join our team"
        sub={d?.careers.intro ?? 'Build your career with onpace.'}
        actions={<Link to={ROUTES.opportunities} className={cta}>See current opportunities</Link>}
      />
      {q.isLoading && <Loading />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {d && (
        <>
          <Section id="mission" title="Mission and vision">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl2 border border-line-soft bg-surface p-6"><h3 className="text-xl font-bold">Our mission</h3><p className="mt-2 text-muted">{d.careers.mission}</p></div>
              <div className="rounded-xl2 border border-line-soft bg-surface p-6"><h3 className="text-xl font-bold">Our vision</h3><p className="mt-2 text-muted">{d.careers.vision}</p></div>
            </div>
          </Section>
          <Section id="values" title="Our values"><Chips items={d.careers.values} label="Company values" /></Section>
          <Section id="benefits" title="Benefits"><IconCards items={d.careers.benefits} /></Section>
          <Section id="why" title="Why join us">
            <ul className="grid gap-3 md:grid-cols-2">
              {d.careers.why_join.map((w) => (
                <li key={w} className="flex items-start gap-2 rounded-md border border-line-soft bg-surface px-4 py-3"><Check size={18} className="mt-1 shrink-0 text-brand" aria-hidden="true" />{w}</li>
              ))}
            </ul>
          </Section>
        </>
      )}
      <Section id="openings" title="Current openings" intro="Browse open roles and apply by email.">
        <Link to={ROUTES.opportunities} className={cta}>See current opportunities</Link>
      </Section>
      <Section id="contacts" title="Contacts">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div><dt className="font-semibold">HR and recruitment</dt><dd><a className="text-link underline" href={`tel:${c.hr.replace(/\D/g, '')}`}>{c.hr}</a></dd></div>
          <div><dt className="font-semibold">Payroll</dt><dd><a className="text-link underline" href={`tel:${c.payroll.replace(/\D/g, '')}`}>{c.payroll}</a></dd></div>
          <div><dt className="font-semibold">Email</dt><dd><a className="text-link underline" href={`mailto:${c.email}`}>{c.email}</a></dd></div>
        </dl>
      </Section>
    </>
  )
}
