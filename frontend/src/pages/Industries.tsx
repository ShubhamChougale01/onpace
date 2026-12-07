import { IconCards, QuoteLink } from '../components/content/blocks'
import { QuoteSection } from '../components/forms/QuoteSection'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Hero, Loading, Section } from '../components/ui'
import { useIndustries } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.industry)!

/** Eight anchored industry sections; the mega-menu deep-links to `#<slug>`. */
export default function Industries() {
  const q = useIndustries()
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: 'Services', to: ROUTES.services }, { label: page.title }]} />
      <Hero title={page.title} sub="Freight, parcel and fulfilment programs shaped by the rules and rhythms of your industry." actions={<QuoteLink />} />
      {q.isLoading && <Loading />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {q.data?.map((i) => (
        <Section key={i.slug} id={i.slug} title={i.title} intro={i.blurb}>
          <IconCards items={i.bullets.map((b) => ({ ...b, icon: b.icon ?? i.icon }))} />
          <p className="mt-6"><QuoteLink variant="ghost" /></p>
        </Section>
      ))}
      <QuoteSection />
    </>
  )
}
