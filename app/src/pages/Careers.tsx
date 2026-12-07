import { Link } from 'react-router-dom'
import { Phone, Mail } from 'lucide-react'
import { PageHero, SectionHead } from '../components/ui'
import { useSeo, Reveal } from '../components/hooks'
import { values } from '../data/jobs'
import { site } from '../data/site'

export default function Careers() {
  useSeo('Careers', 'Join the onpace team: mission, vision, values, benefits and current openings.')
  return (
    <>
      <PageHero title="Join Our Team" sub="Careers at onpace" trail={[{ label: 'Careers' }]}>
        <Link to="/current-opportunities/" className="btn btn-accent">See Current Opportunities</Link>
      </PageHero>
      <section className="section"><div className="container-x grid gap-6 md:grid-cols-2">
        <Reveal className="card"><h2 className="text-2xl font-bold">Our Mission</h2><p className="mt-3 text-muted">To deliver reliable, innovative logistics that help our customers grow, while creating a great place to work.</p></Reveal>
        <Reveal className="card"><h2 className="text-2xl font-bold">Our Vision</h2><p className="mt-3 text-muted">To be Canada’s most trusted logistics partner, recognized for people, technology and service.</p></Reveal>
      </div></section>
      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="Values" title="What we stand for" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map((v) => <li key={v} className="card text-center font-display text-lg font-bold">{v}</li>)}</ul>
      </div></section>
      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Benefits" title="Benefits & Employee Testimonials" />
        <p className="card text-muted">No posts were found. Benefits and testimonials will appear here once published.</p>
      </div></section>
      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="Why Join Us" title="Grow with a company that is growing" sub="Twenty years of growth, 10+ Ontario sites, modern technology and a team that looks out for each other." />
        <Link to="/current-opportunities/" className="btn btn-primary">See Current Opportunities</Link>
      </div></section>
      <section className="section"><div className="container-x grid gap-6 md:grid-cols-3">
        <div className="card"><h2 className="font-bold">HR</h2><a className="mt-2 flex items-center gap-2 font-bold text-link" href="tel:+12898144900"><Phone className="h-4 w-4" aria-hidden />{site.hr}</a></div>
        <div className="card"><h2 className="font-bold">Payroll</h2><a className="mt-2 flex items-center gap-2 font-bold text-link" href="tel:+15194780640"><Phone className="h-4 w-4" aria-hidden />{site.payroll}</a></div>
        <div className="card"><h2 className="font-bold">Email</h2><a className="mt-2 flex items-center gap-2 font-bold text-link" href={`mailto:${site.email}`}><Mail className="h-4 w-4" aria-hidden />{site.email}</a></div>
      </div></section>
    </>
  )
}
