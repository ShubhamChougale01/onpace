import { Link } from 'react-router-dom'
import { FaqList, QuoteLink } from '../components/content/blocks'
import { QuoteSection } from '../components/forms/QuoteSection'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Hero, Loading, Section } from '../components/ui'
import { useFaqs, useServices } from '../hooks/queries'
import { iconFor } from '../lib/icons'
import { pages, ROUTES } from '../lib/routes'

/** `/primary-services/` and `/for-your-need/`: one anchored section per service in the group. */
export default function CombinedServices({ path, group, sub, withFaqs = false }: { path: string; group: string; sub: string; withFaqs?: boolean }) {
  const page = pages.find((p) => p.path === path)!
  const q = useServices(group)
  const faqs = useFaqs('global')
  return (
    <>
      <Seo title={page.title} description={page.description} path={path} />
      <Breadcrumbs trail={[{ label: 'Services', to: ROUTES.services }, { label: page.title }]} />
      <Hero title={page.title} sub={sub} actions={<QuoteLink />} />
      {q.isLoading && <Loading />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {q.data?.map((s) => {
        const Icon = iconFor(s.icon)
        return (
          <Section key={s.slug} id={s.slug} title={s.nav_title}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <Icon size={36} className="shrink-0 text-brand" aria-hidden="true" />
              <div className="max-w-2xl">
                <p className="text-lg">{s.summary}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to={s.path} className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-on-brand hover:brightness-110">
                    Learn more<span className="sr-only"> about {s.nav_title}</span>
                  </Link>
                  <QuoteLink variant="ghost" />
                </div>
              </div>
            </div>
          </Section>
        )
      })}
      {withFaqs && faqs.data && faqs.data.length > 0 && <Section id="faq" title="Frequently asked questions"><FaqList faqs={faqs.data} /></Section>}
      <QuoteSection />
    </>
  )
}
