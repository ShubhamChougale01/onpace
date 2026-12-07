import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Truck, Building2 } from 'lucide-react'
import { useSeo, Reveal, CountUp } from '../components/hooks'
import { SectionHead, IconBadge, Placeholder } from '../components/ui'
import { QuoteForm } from '../components/forms'
import { advantage, proven, homeStats, howItWorks, explorer, timeline, mile, mileLinks } from '../data/home'
import { posts } from '../data/blog'

function Hero() {
  return (
    <header className="mesh relative isolate overflow-hidden text-white">
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-40" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <path className="route-dash" d="M-40 520 C 260 220, 520 600, 760 360 S 1180 120, 1500 260" stroke="#fff" strokeWidth="2.5" fill="none" />
        <path className="route-dash stroke-accent" style={{ animationDuration: '3.4s' }} d="M-40 300 C 300 480, 560 100, 900 300 S 1300 520, 1500 420" strokeWidth="2" fill="none" />
        {[[760, 360], [900, 300], [260, 330]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" className="fill-accent" />)}
      </svg>
      <div className="truck-move pointer-events-none absolute bottom-6 left-0 text-white/30" aria-hidden><Truck className="h-14 w-14" /></div>
      <div className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <p className="eyebrow !text-accent">Canadian 3PL · Since 2005 · Oakville, ON</p>
          <h1 className="mt-5 text-4xl font-extrabold sm:text-6xl lg:text-7xl">onpace – Your Nationwide Logistics Partner</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">From warehouse to doorstep, we move your business forward with advanced technology and a highly vetted driver network.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/services/" className="btn btn-accent">Discover Our Services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <Link to="/track-your-order/" className="btn btn-light">Track Your Order</Link>
          </div>
        </div>
        <div className="glass float hidden !border-white/20 !bg-white/10 p-6 lg:col-span-2 lg:block" aria-hidden>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Live route</p>
          <p className="mt-2 font-display text-2xl font-bold">Oakville → Toronto</p>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full w-2/3 rounded-full bg-accent" /></div>
          <div className="mt-3 flex justify-between text-sm text-white/80"><span>Picked up 9:12</span><span>ETA 11:40</span></div>
        </div>
      </div>
    </header>
  )
}

function Explorer() {
  const [tab, setTab] = useState('all')
  const tabs = [{ id: 'all', label: 'All Services' }, ...explorer.tabs]
  const items = tab === 'all' ? explorer.tabs.flatMap((t) => t.items) : explorer.tabs.find((t) => t.id === tab)!.items
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    setTab(tabs[n].id); document.getElementById(`tab-${tabs[n].id}`)?.focus()
  }
  return (
    <section className="section"><div className="container-x">
      <SectionHead eyebrow="Services" title="Explore Our Services" />
      <div role="tablist" aria-label="Service categories" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" aria-selected={tab === t.id} aria-controls="tabpanel" tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-bold transition ${tab === t.id ? 'border-brand bg-brand text-on-primary' : 'border-line bg-surface hover:border-brand'}`}>{t.label}</button>
        ))}
      </div>
      <ul id="tabpanel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <li key={it.title + it.to}><Link to={it.to} className="card card-hover block h-full">
            <h3 className="text-lg font-bold">{it.title}</h3><p className="mt-2 text-muted">{it.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-link">Learn more <ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link></li>
        ))}
      </ul>
    </div></section>
  )
}

export default function Home() {
  useSeo('onpace', 'onpace — your nationwide logistics partner. Same-day, next-day, rush, final mile, white-glove and 3PL services from Oakville, ON.')
  return (
    <>
      <Hero />
      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Why onpace" title="The onpace Advantage" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantage.map((a, i) => <Reveal as="li" key={a.title} delay={i * 70} className="card card-hover"><IconBadge name={a.icon} /><h3 className="text-lg font-bold">{a.title}</h3><p className="mt-2 text-muted">{a.desc}</p></Reveal>)}
        </ul>
        <div className="mt-8 text-center"><Link to="#quote" className="btn btn-accent">Get a Quote Today</Link></div>
      </div></section>

      <section className="bg-surface-2"><div className="container-x section grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3"><Award className="h-4 w-4" aria-hidden />Award-winning expertise</p>
          <h2 className="h2">Supply Chain Solutions That Work for You</h2>
          <p className="lead mt-5">Since 2005, onpace has grown from a single client and 400,000 packages a year into a Canadian 3PL with 10+ Ontario locations and 100M+ packages delivered. Award-winning expertise, delivered by people who pick up the phone.</p>
          <Link to="/about-us/" className="btn btn-primary mt-7">About Us</Link>
        </Reveal>
        <Placeholder label="Photo placeholder — onpace fleet & warehouse" className="min-h-72" />
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Proven" title="Proven Logistics Solutions for Business Growth" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {proven.map((a, i) => <Reveal as="li" key={a.title} delay={i * 70} className="glass !border-line p-6 shadow-soft"><IconBadge name={a.icon} /><h3 className="text-lg font-bold">{a.title}</h3><p className="mt-2 text-muted">{a.desc}</p></Reveal>)}
        </ul>
      </div></section>

      <section aria-labelledby="trusted" className="border-y border-line bg-surface py-12 overflow-hidden">
        <h2 id="trusted" className="mb-8 text-center text-sm font-bold uppercase tracking-[0.2em] text-muted">Trusted By</h2>
        <div className="flex w-max marquee gap-6" aria-hidden>
          {[...Array(2)].flatMap((_, k) => Array.from({ length: 8 }, (_, i) => (
            <div key={`${k}-${i}`} className="flex h-16 w-44 items-center justify-center gap-2 rounded-2xl border border-dashed border-line bg-surface-2 text-sm font-semibold text-muted"><Building2 className="h-4 w-4" />Client logo {i + 1}</div>
          )))}
        </div>
        <p className="sr-only">Trusted by leading retail, e-commerce, beverage and logistics brands (logo placeholders).</p>
        <p className="mt-6 text-center text-xs text-muted">Logo strip placeholder — real client logos to be supplied with permission.</p>
      </section>

      <section className="mesh text-white" aria-labelledby="stats-h"><div className="container-x section">
        <h2 id="stats-h" className="h2 max-w-3xl">Backed by 20 years of delivering</h2>
        <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {homeStats.map((s) => <div key={s.label} className="glass !border-white/15 !bg-white/10 p-6"><dd className="font-display text-4xl font-extrabold text-accent sm:text-5xl"><CountUp value={s.value} /></dd><dt className="mt-2 text-sm text-white/80">{s.label}</dt></div>)}
        </dl>
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Simple" title="How It Works" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {howItWorks.map((s, i) => <Reveal as="li" key={s.title} delay={i * 80} className="card relative text-center"><span className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-accent font-display text-xl font-extrabold text-navy">{i + 1}</span><h3 className="font-bold">{s.title}</h3><p className="mt-2 text-sm text-muted">{s.desc}</p></Reveal>)}
        </ol>
      </div></section>

      <Explorer />

      <section className="px-5 sm:px-8"><div className="container-x">
        <div className="mesh relative overflow-hidden rounded-[28px] p-10 text-center text-white sm:p-16">
          <Award className="mx-auto h-12 w-12 text-accent" aria-hidden />
          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Excellence Delivered, Recognized Globally</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">Industry recognition for service quality, technology and community impact.</p>
        </div>
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Our journey" title="2016 – 2024: Growing with our customers" />
        <ol className="relative ml-3 space-y-8 border-l-2 border-brand/30 pl-8">
          {timeline.map((t) => <Reveal as="li" key={t.year} className="relative"><span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-bg bg-accent" aria-hidden /><p className="font-display text-3xl font-extrabold text-link">{t.year}</p><p className="mt-1 max-w-2xl text-muted">{t.text}</p></Reveal>)}
        </ol>
      </div></section>

      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="Solutions" title="Solutions for Every Mile" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mile.map((m, i) => <Reveal as="li" key={m.title} delay={i * 70}><Link to={mileLinks[i]} className="card card-hover block h-full"><IconBadge name={m.icon} /><h3 className="text-lg font-bold">{m.title}</h3><p className="mt-2 text-muted">{m.desc}</p></Link></Reveal>)}
        </ul>
        <div className="mt-8"><Link to="/services/" className="btn btn-primary">View All Services</Link></div>
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Insights" title="Latest from the blog" />
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug} className="card card-hover flex flex-col">
              <p className="text-xs font-bold uppercase tracking-wide text-link">{p.category}</p>
              <h3 className="mt-2 text-xl font-bold"><Link to={`/blog/${p.slug}/`} className="hover:underline">{p.title}</Link></h3>
              <time dateTime={p.date} className="mt-2 text-sm text-muted">{new Date(p.date).toLocaleDateString('en-CA', { dateStyle: 'long' })}</time>
              <Link to={`/blog/${p.slug}/`} className="mt-auto pt-5 font-bold text-link">View More <span className="sr-only">about {p.title}</span> →</Link>
            </li>
          ))}
        </ul>
        <div className="mt-8"><Link to="/blog/" className="btn btn-ghost">Latest Articles</Link></div>
      </div></section>

      <QuoteForm />
    </>
  )
}
