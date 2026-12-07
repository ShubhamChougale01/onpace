import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../api'
import { CoverArt } from '../components/blog/CoverArt'
import { Markdown } from '../components/blog/Markdown'
import { PostCard } from '../components/blog/PostCard'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Loading, Section } from '../components/ui'
import { useBlog, usePost } from '../hooks/queries'
import { fmtDate } from '../lib/format'
import { ROUTES } from '../lib/routes'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const q = usePost(slug)
  const post = q.data
  const related = useBlog({ category: post?.category, page_size: 4 })
  if (q.error instanceof ApiError && q.error.status === 404) return <NotFound />

  const path = `${ROUTES.blog}${slug}/`
  const title = post?.title ?? slug.replace(/-/g, ' ')
  const others = (related.data?.items ?? []).filter((p) => p.slug !== slug).slice(0, 3)
  const url = typeof window === 'undefined' ? path : window.location.origin + path
  const jsonLd = post && {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    author: { '@type': 'Person', name: post.author.name },
    publisher: { '@type': 'Organization', name: 'onpace' },
    mainEntityOfPage: url,
    articleSection: post.category,
  }

  return (
    <>
      <Seo title={title} description={post?.excerpt ?? 'Blog article.'} path={path} />
      {jsonLd && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>
      )}
      <Breadcrumbs trail={[{ label: 'Latest Articles', to: ROUTES.blog }, { label: title }]} />
      <article className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">{title}</h1>
        {q.isLoading && <Loading label="Loading article…" />}
        {q.isError && <div className="mt-6"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
        {post && (
          <>
            <p className="mt-4 text-muted">
              By <span data-testid="byline">{post.author.name}</span> · <time dateTime={post.published_at}>{fmtDate(post.published_at)}</time> · {post.category}
            </p>
            <CoverArt slug={post.slug} alt={post.cover_alt} className="mt-6 h-48 rounded-xl2 object-cover" />
            <p className="mt-6 text-xl text-muted">{post.excerpt}</p>
            <Markdown>{post.body}</Markdown>
            <aside aria-label="About the author" className="mt-10 rounded-xl2 border border-line-soft bg-surface p-5">
              <p className="font-bold">{post.author.name}</p>
              <p className="text-muted">{post.author.bio}</p>
            </aside>
            <aside aria-labelledby="cta-h" className="mt-8 rounded-xl2 bg-brand p-6 text-on-brand">
              <h2 id="cta-h" className="text-xl font-extrabold">Ready to move on pace?</h2>
              <p className="mt-1 opacity-90">Tell us what you need moved and we will reply with a clear price.</p>
              <div className="mt-4"><Link to={ROUTES.quote} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-on-accent">Get a Quote</Link></div>
            </aside>
          </>
        )}
      </article>
      {others.length > 0 && (
        <Section id="related" title="Related articles">
          <ul className="grid gap-6 md:grid-cols-3">
            {others.map((p) => <li key={p.slug}><PostCard p={p} /></li>)}
          </ul>
        </Section>
      )}
    </>
  )
}
