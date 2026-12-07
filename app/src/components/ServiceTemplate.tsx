import { Link } from 'react-router-dom'
import { Check, X, ArrowRight } from 'lucide-react'
import type { ServiceData } from '../data/services'
import { Accordion, IconBadge, PageHero, SectionHead } from './ui'
import { CountUp, Reveal, useSeo } from './hooks'
import { QuoteForm } from './forms'

const crumbParent = (g: ServiceData['group']) =>
  g === 'primary' ? { label: 'Primary Services', to: '/primary-services/' } : g === 'need' ? { label: 'For your Need', to: '/for-your-need/' } : { label: 'Services', to: '/services/' }

export function Cards({ items, cols = 'lg:grid-cols-3' }: { items: { title: string; desc: string; icon?: string }[]; cols?: string }) {
  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {items.map((t, i) => (
        <Reveal as="li" key={t.title} delay={i * 60} className="card card-hover">
          <IconBadge name={t.icon} />
          <h3 className="text-lg font-bold">{t.title}</h3>
          <p className="mt-2 text-muted">{t.desc}</p>
        </Reveal>
      ))}
    </ul>
  )
}

export function Steps({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 70} className="card relative">
          <span className="font-display text-5xl font-extrabold text-brand/80" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-1 text-lg font-bold"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
          <p className="mt-2 text-muted">{s.desc}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function StatsBand({ title, stats, points }: { title: string; stats: { value: string; label: string }[]; points: string[] }) {
  return (
    <section className="mesh text-white" aria-labelledby={`why-${title.length}`}>
      <div className="container-x section">
        <h2 id={`why-${title.length}`} className="h2 max-w-3xl">{title}</h2>
        <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass !border-white/15 !bg-white/10 p-6">
              <dd className="font-display text-4xl font-extrabold text-accent sm:text-5xl"><CountUp value={s.value} /></dd>
              <dt className="mt-2 text-sm text-white/80">{s.label}</dt>
            </div>
          ))}
        </dl>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {points.map((p) => <li key={p} className="flex items-start gap-3 text-white/90"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />{p}</li>)}
        </ul>
      </div>
    </section>
  )
}

export default function ServiceTemplate({ data }: { data: ServiceData }) {
  useSeo(data.name, data.meta)
  const parent = crumbParent(data.group)
  return (
    <>
      <PageHero title={data.h1} sub={data.sub} trail={[parent, { label: data.name }]}>
        <Link to="#quote" className="btn btn-accent">Get a Quote <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        <a href="tel:+19058132188" className="btn btn-light">Call +1-905-813-2188</a>
      </PageHero>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow={data.name} title={data.typesHeading} />
        <Cards items={data.types} />
      </div></section>

      <section className="bg-surface-2"><div className="container-x section grid items-start gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="h2">{data.whatIs.title}</h2>
          <div className="mt-5 space-y-4 text-lg text-muted">{data.whatIs.body.map((b) => <p key={b}>{b}</p>)}</div>
          <Link to="#quote" className="btn btn-primary mt-7">Get a Quote</Link>
        </Reveal>
        {data.scope ? (
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <div className="card"><h3 className="mb-3 font-bold text-link">What we do</h3><ul className="space-y-2">{data.scope.does.map((d) => <li key={d} className="flex gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden />{d}</li>)}</ul></div>
            <div className="card"><h3 className="mb-3 font-bold">What we do not do</h3><ul className="space-y-2">{data.scope.doesNot.map((d) => <li key={d} className="flex gap-2 text-sm text-muted"><X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden />{d}</li>)}</ul></div>
          </Reveal>
        ) : (
          <Reveal className="mesh grid min-h-64 place-items-center rounded-[24px] p-8 text-center text-white"><p className="font-display text-2xl font-bold">{data.name}<br /><span className="text-accent">delivered with confidence</span></p></Reveal>
        )}
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Key features" title={data.featuresHeading} />
        <Cards items={data.features} />
      </div></section>

      <StatsBand title={data.whyHeading} stats={data.stats} points={data.whyPoints} />

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Step by step" title={data.stepsHeading} />
        <Steps steps={data.steps} />
      </div></section>

      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="Industries & coverage" title={data.audienceHeading} />
        <ul className="flex flex-wrap gap-3">
          {data.audience.map((a) => <Reveal as="li" key={a} className="rounded-full border border-line bg-surface px-5 py-2.5 font-semibold shadow-soft">{a}</Reveal>)}
        </ul>
      </div></section>

      <section className="section"><div className="container-x">
        <SectionHead eyebrow="Benefits" title={data.benefitsHeading} />
        <Cards items={data.benefits} />
      </div></section>

      <section className="bg-surface-2"><div className="container-x section">
        <SectionHead eyebrow="FAQ" title={`${data.name}: frequently asked questions`} />
        <div className="max-w-4xl"><Accordion items={data.faqs} /></div>
      </div></section>

      <QuoteForm />
    </>
  )
}
