import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { site, footerLinks, policyLinks, supportLinks, shopLinks } from '../data/site'
import { LogoMark, Placeholder, Facebook, Linkedin, Instagram } from './ui'

export default function Footer() {
  const col = 'space-y-2.5 text-sm text-white/75'
  const a = 'hover:text-accent hover:underline underline-offset-4'
  return (
    <footer className="mt-8 bg-navy text-white">
      <div className="container-x">
        <div className="cta-band -translate-y-1/2 rounded-[28px] p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Simplify your logistics</h2>
              <p className="mt-2 max-w-xl opacity-90">Partner with us for reliable logistics solutions!</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact-us/#quote" className="btn btn-accent">Get a Quote</Link>
              <a href={site.phoneHref} className="btn btn-light"><Phone className="h-4 w-4" aria-hidden />{site.phone}</a>
            </div>
          </div>
        </div>
        <div className="grid gap-10 pb-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5"><LogoMark /><span className="font-display text-xl font-extrabold">onpace</span></div>
            <address className="mt-5 space-y-2.5 text-sm not-italic text-white/80">
              <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /><a className={a} href={site.mapUrl} target="_blank" rel="noreferrer">{site.addressLine}, {site.addressCity}</a></p>
              <p className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /><a className={a} href={`mailto:${site.email}`}>{site.email}</a></p>
              <p className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /><a className={a} href={site.phoneHref}>{site.phone}</a></p>
            </address>
            <div className="mt-5 flex gap-3">
              {[[Facebook, 'Facebook', site.facebook], [Linkedin, 'LinkedIn (onpace)', site.linkedin], [Instagram, 'Instagram', site.instagram]].map(([I, l, h]) => {
                const Ico = I as typeof Facebook
                return <a key={l as string} href={h as string} aria-label={l as string} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-accent hover:text-navy"><Ico className="h-4 w-4" aria-hidden /></a>
              })}
            </div>
            <Placeholder label="Google Map embed — 2770 Plymouth Dr, Oakville" className="mt-6 !border-white/20 !bg-white/5 !text-white/70 h-32" />
          </div>
          <nav aria-label="Footer company"><h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">Company</h3>
            <ul className={col}>{footerLinks.map((l) => <li key={l.label}><Link className={a} to={l.to}>{l.label}</Link></li>)}</ul></nav>
          <nav aria-label="Footer policies"><h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">Policies</h3>
            <ul className={col}>{policyLinks.map((l) => <li key={l.label}><Link className={a} to={l.to}>{l.label}</Link></li>)}</ul></nav>
          <nav aria-label="Footer support"><h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-accent">Support</h3>
            <ul className={col}>{supportLinks.map((l) => <li key={l.label}><Link className={a} to={l.to}>{l.label}</Link></li>)}</ul></nav>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} onpace. Prototype — not the live site.</p>
          <ul className="flex gap-4" aria-label="Account links">{shopLinks.map((l) => <li key={l.to}><Link className="hover:text-accent hover:underline" to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  )
}
