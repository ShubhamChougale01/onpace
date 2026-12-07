import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { EmptyState, ErrorState, Loading, Section } from '../components/ui'
import { useJobs, useSite } from '../hooks/queries'
import { FALLBACK_CONTACT } from '../lib/contact'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.opportunities)!

export default function Opportunities() {
  const q = useJobs()
  const site = useSite()
  const hr = site.data?.contact.hr ?? FALLBACK_CONTACT.hr
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: 'Careers', to: ROUTES.careers }, { label: page.title }]} />
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Current Opportunities</h1>
        <p className="mt-3 max-w-2xl text-muted">Open roles at onpace. Apply by email — we reply to every application.</p>
      </div>
      <Section id="positions" title="Open positions">
        {q.isLoading && <Loading label="Loading open positions…" />}
        {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {q.data?.empty_state && (
          <EmptyState title="No openings right now">
            New roles are posted here first. <Link className="text-link underline" to={ROUTES.contact}>Contact us</Link> or call HR on {hr} to be considered for future roles.
          </EmptyState>
        )}
        {q.data && !q.data.empty_state && (
          <div className="relative overflow-x-auto rounded-xl2 border border-line-soft">
            <table className="w-full min-w-[34rem] text-left">
              <caption className="sr-only">Open positions at onpace</caption>
              <thead className="bg-surface-2">
                <tr>
                  <th scope="col" className="px-4 py-3">Position</th>
                  <th scope="col" className="px-4 py-3">Location</th>
                  <th scope="col" className="px-4 py-3">Type</th>
                  <th scope="col" className="px-4 py-3">Apply</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {q.data.items.map((j) => (
                  <tr key={j.id}>
                    <th scope="row" className="px-4 py-3 font-semibold">{j.title}</th>
                    <td className="px-4 py-3">{j.location}</td>
                    <td className="px-4 py-3">{j.type}</td>
                    <td className="px-4 py-3">
                      <a className="text-link underline" href={`mailto:${j.apply_email}?subject=${encodeURIComponent(`Application: ${j.title}`)}`}>
                        Apply<span className="sr-only"> for {j.title}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </>
  )
}
