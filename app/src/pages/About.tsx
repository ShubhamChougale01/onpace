import { PageHero, SectionHead, Placeholder } from '../components/ui'
import { useSeo, Reveal, CountUp } from '../components/hooks'
import { Cards } from '../components/ServiceTemplate'
import { QuoteForm } from '../components/forms'
import { aboutStats, does, serve, coverage, advantageBlocks } from '../data/about'

export default function About() {
  useSeo('About Us', 'onpace is a Canadian 3PL founded in 2005 and headquartered in Oakville, Ontario, with 10+ Ontario locations and 100M+ packages delivered.')
  return (
    <>
      <PageHero title="About onpace" sub="A Canadian third-party logistics company founded in 2005, headquartered in Oakville, Ontario — offering same-day, next-day, rush, final mile, white glove and e-commerce fulfilment." trail={[{ label: 'About Us' }]} />
      <section className="section"><div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">Who We Are</p>
          <h2 className="h2">From one client to 100M+ packages</h2>
          <p className="lead mt-5">onpace started with one client and 400,000 packages a year. Today we operate 10+ Ontario locations with fleets ranging from sprinter vans to tractor-trailers, and have delivered more than 100 million packages.</p>
        </Reveal>
        <Placeholder label="Photo placeholder — team & Oakville HQ" className="min-h-64" />
      </div></section>
      <section className="mesh text-white" aria-label="Key figures"><div className="container-x section">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-5">
          {aboutStats.map((s) => <div key={s.label} className="glass !border-white/15 !bg-white/10 p-5"><dd className="font-display text-3xl font-extrabold text-accent sm:text-4xl"><CountUp value={s.value} /></dd><dt className="mt-2 text-sm text-white/80">{s.label}</dt></div>)}
        </dl>
      </div></section>
      <section className="section"><div className="container-x"><SectionHead eyebrow="Services" title="What onpace Does" /><Cards items={does} /></div></section>
      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="Industries" title="Who We Serve" />
        <ul className="flex flex-wrap gap-3">{serve.map((s) => <li key={s} className="rounded-full border border-line bg-surface px-5 py-2.5 font-semibold shadow-soft">{s}</li>)}</ul>
      </div></section>
      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Where we deliver" title="Coverage Area" />
        <ul className="grid gap-4 md:grid-cols-2">{coverage.map((c) => <li key={c.t} className="card"><h3 className="font-bold">{c.t}</h3><p className="mt-1 text-muted">{c.d}</p></li>)}</ul>
      </div></section>
      <section className="bg-surface-2"><div className="container-x section"><SectionHead eyebrow="Why us" title="Your Logistics Advantage" /><Cards items={advantageBlocks} /></div></section>
      <QuoteForm />
    </>
  )
}
