import { Link } from 'react-router-dom'
import { PageHero, SectionHead } from '../components/ui'
import { useSeo } from '../components/hooks'
import { Cards } from '../components/ServiceTemplate'
import { QuoteForm } from '../components/forms'
import { industries } from '../data/industries'
import { Icon } from '../components/ui'

export default function Industries() {
  useSeo('For your Industry', 'onpace industry solutions: LTL/FTL, pick pack & ship, alcohol, pharmaceutical, manufacturers, retailers, e-commerce and 3PL.')
  return (
    <>
      <PageHero title="For your Industry" sub="Logistics built around the rules, risks and rhythms of your sector." trail={[{ label: 'For your Industry' }]} />
      <nav aria-label="Industry sections" className="sticky top-[72px] z-30 border-b border-line bg-surface/90 backdrop-blur">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {industries.map((s) => <li key={s.id}><a href={`#${s.id}`} className="whitespace-nowrap rounded-full border border-line px-4 py-1.5 text-sm font-semibold hover:border-brand">{s.title}</a></li>)}
        </ul>
      </nav>
      {industries.map((s, i) => (
        <section key={s.id} id={s.id} className={`section ${i % 2 ? 'bg-surface-2' : ''}`}><div className="container-x">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-accent text-navy"><Icon name={s.icon} className="h-7 w-7" /></span>
          <SectionHead title={s.title} sub={s.intro} />
          <Cards items={s.items} cols="lg:grid-cols-4" />
          <Link to="#quote" className="btn btn-accent mt-8">Get a Quote</Link>
        </div></section>
      ))}
      <QuoteForm />
    </>
  )
}
