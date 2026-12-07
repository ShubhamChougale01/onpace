import { Link } from 'react-router-dom'
import { PageHero, Accordion, SectionHead } from '../components/ui'
import { useSeo } from '../components/hooks'
import { Cards } from '../components/ServiceTemplate'
import { QuoteForm } from '../components/forms'
import { primary, need } from '../data/services'
import { generalFaqs } from '../data/faqs'

export default function CombinedServices({ kind }: { kind: 'primary' | 'need' }) {
  const list = kind === 'primary' ? primary : need
  const title = kind === 'primary' ? 'Primary Services' : 'For your Need'
  useSeo(title, `${title} from onpace: ${list.map((s) => s.name).join(', ')}.`)
  return (
    <>
      <PageHero title={title} sub={kind === 'primary' ? 'Same day, next day and rush delivery — plus dedicated couriers.' : 'Choose the service built for the job: sortation, final mile, home, e-commerce, mid-mile, white glove and warehousing.'} trail={[{ label: title }]} />
      {list.map((s, i) => (
        <section key={s.slug} id={s.anchor || s.slug} className={`section ${i % 2 ? 'bg-surface-2' : ''}`}>
          <div className="container-x">
            <SectionHead eyebrow={`0${i + 1}`} title={s.name} sub={s.sub} />
            <Cards items={s.features.slice(0, 4)} cols="lg:grid-cols-4" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="#quote" className="btn btn-accent">Get a Quote</Link>
              <Link to={s.path} className="btn btn-ghost">Full {s.name} page</Link>
            </div>
          </div>
        </section>
      ))}
      <section className="section"><div className="container-x"><SectionHead eyebrow="FAQ" title="Frequently asked questions" /><div className="max-w-4xl"><Accordion items={generalFaqs.slice(0, 7)} /></div></div></section>
      <QuoteForm />
    </>
  )
}
