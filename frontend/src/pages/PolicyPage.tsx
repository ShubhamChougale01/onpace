import { Download, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ApiError } from '../api'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Loading } from '../components/ui'
import { usePolicy } from '../hooks/queries'
import { pages } from '../lib/routes'
import NotFound from './NotFound'

const DEMO = 'Demo content, not legal advice. This is original placeholder copy for the prototype.'
const btn = 'inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line px-5 font-semibold hover:bg-surface-2'

/**
 * One layout for every policy / legal page: demo notice, table of contents, numbered anchored sections, downloads, print.
 * The h1 comes from the route's static title until the API answers, so there is always exactly one.
 */
export default function PolicyPage({ slug, path }: { slug: string; path: string }) {
  const page = pages.find((p) => p.path === path)!
  const q = usePolicy(slug)
  if (q.error instanceof ApiError && q.error.status === 404) return <NotFound />
  const policy = q.data
  const sections = policy?.body.sections ?? []

  return (
    <>
      <Seo title={page.title} description={policy?.body.meta ?? page.description} path={path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-[length:var(--text-3xl)] font-extrabold">{policy?.title ?? page.title}</h1>
          <button type="button" onClick={() => window.print()} className={`${btn} print:hidden`}>
            <Printer size={18} aria-hidden="true" /> Print this page
          </button>
        </div>
        <p role="note" className="mt-5 rounded-md border-2 border-line bg-surface-2 px-4 py-3 text-sm">
          <strong>Demo.</strong> {policy?.body.note ?? DEMO}
        </p>
        {q.isLoading && <Loading />}
        {q.isError && <div className="mt-6"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
        {policy && (
          <>
            <p className="mt-6 text-lg text-muted">{policy.body.intro}</p>
            <nav aria-label="Table of contents" className="mt-8 rounded-xl2 border border-line-soft bg-surface p-5 print:hidden">
              <h2 className="text-lg font-bold">On this page</h2>
              <ol className="mt-3 columns-1 gap-8 sm:columns-2">
                {sections.map((s, i) => (
                  <li key={s.id} className="py-0.5">
                    <Link to={{ hash: s.id }} className="text-link underline">{i + 1}. {s.title}</Link>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-10 space-y-10">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 break-inside-avoid-page">
                  <h2 id={`${s.id}-h`} className="text-2xl font-extrabold">{i + 1}. {s.title}</h2>
                  {s.body?.map((t) => <p key={t} className="mt-3 text-lg">{t}</p>)}
                  {s.bullets && <ul className="mt-3 list-disc space-y-1 pl-6 text-lg">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                  {s.subs?.map((u) => (
                    <div key={u.title} className="mt-5">
                      <h3 className="text-lg font-bold">{u.title}</h3>
                      <p className="mt-1 text-muted">{u.body}</p>
                    </div>
                  ))}
                  {s.downloads && (
                    <p className="mt-5 flex flex-wrap gap-3 print:hidden">
                      {s.downloads.map((d) => (
                        <a key={d.file} href={`/downloads/${d.file}`} download className={btn}>
                          <Download size={18} aria-hidden="true" /> {d.label} <span className="text-sm text-muted">(PDF, placeholder)</span>
                        </a>
                      ))}
                    </p>
                  )}
                </section>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
