import { Link } from 'react-router-dom'
import { QuoteLink } from '../components/content/blocks'
import { QuoteSection } from '../components/forms/QuoteSection'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { Card, ErrorState, Hero, Loading, Section } from '../components/ui'
import { useServiceGroups } from '../hooks/queries'
import { iconFor } from '../lib/icons'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.services)!
const HUB_LINK: Record<string, string> = { primary: ROUTES.primary, need: ROUTES.need, industry: ROUTES.industry }

export default function ServicesHub() {
  const q = useServiceGroups()
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <Hero title="Services" sub="Delivery, logistics and warehousing built around how you ship — by speed, by need and by industry." actions={<QuoteLink />} />
      {q.isLoading && <Loading />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {q.data?.map((g) => (
        <Section key={g.slug} id={g.slug} title={g.title}>
          {g.services.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {g.services.map((s) => {
                const Icon = iconFor(s.icon)
                return (
                  <li key={s.slug}>
                    <Card className="h-full">
                      <Icon size={28} className="text-brand" aria-hidden="true" />
                      <h3 className="mt-4 text-lg font-bold"><Link to={s.path} className="hover:underline">{s.nav_title}</Link></h3>
                    </Card>
                  </li>
                )
              })}
            </ul>
          ) : null}
          {HUB_LINK[g.slug] && (
            <p className="mt-6"><Link className="font-semibold text-link underline" to={HUB_LINK[g.slug]}>See all {g.title.toLowerCase()}</Link></p>
          )}
        </Section>
      ))}
      <QuoteSection />
    </>
  )
}
