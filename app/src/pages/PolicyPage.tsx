import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'
import type { PolicyDoc } from '../data/policies'

export default function PolicyPage({ doc }: { doc: PolicyDoc }) {
  useSeo(doc.title, doc.meta)
  return (
    <>
      <PageHero title={doc.title} sub={doc.intro} trail={[{ label: doc.title }]} />
      <div className="container-x section grid gap-10 lg:grid-cols-4">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-link">On this page</p>
          <ol className="space-y-1.5 text-sm">
            {doc.sections.map((sec, i) => <li key={sec.id}><a className="text-muted hover:text-link hover:underline" href={`#${sec.id}`}>{i + 1}. {sec.title}</a></li>)}
          </ol>
        </nav>
        <article className="prose-doc lg:col-span-3">
          {doc.note && <p role="note" className="mb-8 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm !text-fg">{doc.note}</p>}
          {doc.sections.map((sec, i) => (
            <section key={sec.id} id={sec.id} className="mb-10">
              <h2 className="mb-3 text-2xl font-bold text-fg">{i + 1}. {sec.title}</h2>
              {sec.body?.map((b) => <p key={b}>{b}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {sec.subs?.map((sub, j) => (
                <div key={sub.title} className="mb-4"><h3 className="mb-1 text-lg font-bold text-fg">{i + 1}.{j + 1} {sub.title}</h3><p>{sub.body}</p></div>
              ))}
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
