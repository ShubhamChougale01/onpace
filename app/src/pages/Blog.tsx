import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'
import { posts } from '../data/blog'
import { QuoteForm } from '../components/forms'
import NotFound from './NotFound'

const fmt = (d: string) => new Date(d).toLocaleDateString('en-CA', { dateStyle: 'long' })

export function Blog() {
  useSeo('Latest Articles', 'Logistics insights, guides and news from onpace.')
  return (
    <>
      <PageHero title="Latest Articles" sub="Guides, trends and news from the onpace team." trail={[{ label: 'Latest Articles' }]} />
      <div className="container-x section">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className="card card-hover flex flex-col">
              <p className="text-xs font-bold uppercase tracking-wide text-link">{p.category}</p>
              <h2 className="mt-2 text-xl font-bold"><Link className="hover:underline" to={`/blog/${p.slug}/`}>{p.title}</Link></h2>
              <p className="mt-3 text-muted">{p.excerpt}</p>
              <time dateTime={p.date} className="mt-auto pt-4 text-sm text-muted">{fmt(p.date)} · {p.author}</time>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const p = posts.find((x) => x.slug === slug)
  useSeo(p?.title ?? 'Not found', p?.excerpt)
  if (!p) return <NotFound />
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 3)
  return (
    <>
      <PageHero title={p.title} trail={[{ label: 'Latest Articles', to: '/blog/' }, { label: p.title }]}>
        <p className="text-white/80"><time dateTime={p.date}>{fmt(p.date)}</time> · {p.author} · {p.category}</p>
      </PageHero>
      <article className="container-x section prose-doc mx-auto max-w-3xl">
        {p.body.map((b) => <p key={b} className="!text-lg">{b}</p>)}
      </article>
      <section className="bg-surface-2"><div className="container-x section">
        <h2 className="mb-6 text-2xl font-bold">More articles</h2>
        <ul className="grid gap-5 md:grid-cols-3">{related.map((r) => <li key={r.slug} className="card card-hover"><Link className="font-bold hover:underline" to={`/blog/${r.slug}/`}>{r.title}</Link></li>)}</ul>
      </div></section>
      <QuoteForm />
    </>
  )
}
