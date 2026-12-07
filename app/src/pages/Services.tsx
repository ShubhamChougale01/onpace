import { Link } from 'react-router-dom'
import { PageHero, SectionHead } from '../components/ui'
import { useSeo, Reveal } from '../components/hooks'
import { QuoteForm } from '../components/forms'
import { primaryServices, needServices, industryServices, type NavLink } from '../data/site'

export default function Services() {
  useSeo('Services', 'All onpace services: primary delivery services, services for your need, and solutions for your industry.')
  const group = (t: string, hub: string, ls: NavLink[]) => (
    <section className="mb-14" aria-labelledby={`g-${t}`}>
      <SectionHead eyebrow={`${ls.length} services`} title={t} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ls.map((l, i) => (
          <Reveal as="li" key={l.to} delay={i * 40}><Link to={l.to} className="card card-hover block h-full">
            <h3 className="text-lg font-bold">{l.label}</h3>{l.blurb && <p className="mt-2 text-muted">{l.blurb}</p>}
            <span className="mt-4 inline-block text-sm font-bold text-link">Learn More →</span>
          </Link></Reveal>
        ))}
      </ul>
      <Link to={hub} className="mt-5 inline-block font-bold text-link underline underline-offset-4">See all on one page</Link>
    </section>
  )
  return (
    <>
      <PageHero title="Our Services" sub="Primary services, solutions for every need and expertise for your industry — one partner." trail={[{ label: 'Services' }]} />
      <div className="container-x section">
        {group('Primary Services', '/primary-services/', primaryServices)}
        {group('For your Need', '/for-your-need/', needServices)}
        {group('For your Industry', '/for-your-industry/', industryServices)}
      </div>
      <QuoteForm id="quote" title="Contact Us Now" sub="Let's Get Moving! Tell us about your shipment." />
    </>
  )
}
