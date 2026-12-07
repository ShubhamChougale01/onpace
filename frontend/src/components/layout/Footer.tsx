import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSite } from '../../hooks/queries'
import { footerCompany, footerPolicies, footerSupport, ROUTES, type NavLink } from '../../lib/routes'
import { Logo } from '../ui/Logo'
import { FacebookIcon, LinkedinIcon } from '../ui/Social'
import { FALLBACK_CONTACT } from '../../lib/contact'

function Col({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-sm font-bold uppercase tracking-wide text-muted">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((l) => <li key={l.label}><Link className="inline-block py-1 hover:underline" to={l.to}>{l.label}</Link></li>)}
      </ul>
    </nav>
  )
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { data } = useSite()
  const c = { ...FALLBACK_CONTACT, ...(data?.contact ?? {}) }
  return (
    <footer className="print:hidden mt-24 border-t border-line-soft bg-surface-2">
      <section aria-label="Request a quote" className="mx-auto -mt-12 max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl2 p-8 text-white md:flex-row md:items-center" style={{ background: 'linear-gradient(120deg, var(--brand-base), #1659d6)' }}>
          <div>
            <p className="font-display text-2xl font-extrabold">Ready to move on pace?</p>
            <p className="mt-1 opacity-90">Tell us what you need moved — we reply with a clear price, fast.</p>
          </div>
          <Link to={ROUTES.quote} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:brightness-105">Get a Quote</Link>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <address className="mt-4 space-y-2 not-italic text-muted">
            <p className="flex items-start gap-2"><MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" /><a className="hover:underline" href={c.mapUrl}>{c.addressLine}, {c.addressCity}</a></p>
            <p className="flex items-center gap-2"><Phone size={16} aria-hidden="true" /><a className="hover:underline" href={c.phoneHref}>{c.phone}</a></p>
            <p className="flex items-center gap-2"><Mail size={16} aria-hidden="true" /><a className="hover:underline" href={`mailto:${c.email}`}>{c.email}</a></p>
          </address>
          <ul className="mt-4 flex gap-3">
            <li><a aria-label="onpace on Facebook" href={data?.socials.facebook ?? 'https://www.facebook.com/'} className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line"><FacebookIcon size={18} /></a></li>
            <li><a aria-label="onpace on LinkedIn" href={data?.socials.linkedin ?? 'https://www.linkedin.com/'} className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line"><LinkedinIcon size={18} /></a></li>
          </ul>
          <div role="img" aria-label="Map placeholder" className="mt-4 flex h-24 items-center justify-center rounded-md border border-dashed border-line text-xs text-muted">Map placeholder</div>
        </div>
        <Col title="Company" links={footerCompany} />
        <Col title="Policies" links={footerPolicies} />
        <Col title="Support" links={footerSupport} />
      </div>
      <p className="border-t border-line-soft px-6 py-5 text-center text-sm text-muted">
        © {YEAR} onpace. Prototype for demonstration — all contact details, statistics and partner names are fictional or illustrative.
      </p>
    </footer>
  )
}
