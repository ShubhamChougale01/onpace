import { Link, useSearchParams } from 'react-router-dom'
import { PostCard } from '../components/blog/PostCard'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { EmptyState, ErrorState, Loading, Section } from '../components/ui'
import { useBlog } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.blog)!
export const PAGE_SIZE = 6

const href = (category: string, n: number) => {
  const q = new URLSearchParams()
  if (category) q.set('category', category)
  if (n > 1) q.set('page', String(n))
  const s = q.toString()
  return s ? `?${s}` : ROUTES.blog
}

export default function Blog() {
  const [params] = useSearchParams()
  const category = params.get('category') ?? ''
  const n = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1)
  const q = useBlog({ category: category || undefined, page: n, page_size: PAGE_SIZE })
  const pageCount = q.data ? Math.max(1, Math.ceil(q.data.total / q.data.page_size)) : 1
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-5 font-semibold ${active ? 'bg-brand text-on-brand' : 'border border-line hover:bg-surface-2'}`

  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Latest Articles</h1>
        <p className="mt-3 max-w-2xl text-muted">News, guides and practical advice on delivery, logistics and fulfilment from the onpace team.</p>
      </div>
      <Section id="posts" title={category ? `${category} articles` : 'All articles'}>
        {q.data && q.data.categories.length > 0 && (
          <nav aria-label="Filter by category" className="mb-8">
            <ul className="flex flex-wrap gap-3">
              <li><Link to={ROUTES.blog} aria-current={category === '' ? 'true' : undefined} className={chip(category === '')}>All</Link></li>
              {q.data.categories.map((c) => (
                <li key={c}>
                  <Link to={href(c, 1)} aria-current={category === c ? 'true' : undefined} className={chip(category === c)}>{c}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div aria-live="polite">
          {q.isLoading && <Loading label="Loading articles…" />}
          {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
          {q.data && q.data.items.length === 0 && <EmptyState title="No articles in this category yet">Try another category or view all articles.</EmptyState>}
        </div>
        {q.data && q.data.items.length > 0 && (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {q.data.items.map((p) => <li key={p.slug}><PostCard p={p} cover /></li>)}
          </ul>
        )}
        {pageCount > 1 && (
          <nav aria-label="Pagination" className="mt-10">
            <ul className="flex flex-wrap items-center gap-2">
              {n > 1 && <li><Link rel="prev" to={href(category, n - 1)} className={chip(false)}>Previous</Link></li>}
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((i) => (
                <li key={i}>
                  <Link to={href(category, i)} aria-current={i === n ? 'page' : undefined} aria-label={`Page ${i}`} className={chip(i === n)}>{i}</Link>
                </li>
              ))}
              {n < pageCount && <li><Link rel="next" to={href(category, n + 1)} className={chip(false)}>Next</Link></li>}
            </ul>
          </nav>
        )}
      </Section>
    </>
  )
}
