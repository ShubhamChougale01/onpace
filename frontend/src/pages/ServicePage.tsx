import type { ServiceSections } from '../api/types'
import { Breadcrumbs, type Crumb } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { QuoteSection } from '../components/forms/QuoteSection'
import { CheckList, Chips, FaqList, IconCards, QuoteLink, StatBand, StepList } from '../components/content/blocks'
import { ErrorState, Hero, Loading, Section } from '../components/ui'
import { useService } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const HUB: Record<string, Crumb> = {
  primary: { label: 'Primary Services', to: ROUTES.primary },
  need: { label: 'For Your Need', to: ROUTES.need },
}

/**
 * One template for all 11 service pages and (with `landing`) the 2 seasonal landing pages.
 * The h1 always renders — from the route's static title while loading — so the page never lacks a heading.
 */
export default function ServicePage({ slug, path, landing = false }: { slug: string; path: string; landing?: boolean }) {
  const page = pages.find((p) => p.path === path)!
  const q = useService(slug)
  const s = q.data
  const sec = s?.sections
  const trail: Crumb[] = [{ label: 'Services', to: ROUTES.services }]
  const hub = s && HUB[s.group]
  if (hub) trail.push(hub)
  trail.push({ label: s?.nav_title ?? page.title })

  return (
    <>
      <Seo title={s?.meta_title ?? page.title} description={s?.meta_desc ?? page.description} path={path} />
      <Breadcrumbs trail={trail} />
      <Hero title={s?.hero_title ?? page.title} sub={s?.hero_sub ?? page.description} actions={<QuoteLink />} />
      {q.isLoading && <Loading label="Loading service details…" />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {s && sec && (
        <>
          <Section id="types" title={sec.types.heading}><IconCards items={sec.types.items} /></Section>

          <Section id="about" title={sec.explainer.title}>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="max-w-prose space-y-4 text-lg">{sec.explainer.body.map((p) => <p key={p}>{p}</p>)}</div>
              {sec.coverage && (
                <div className="grid gap-6 sm:grid-cols-2">
                  <div><h3 className="font-bold">What we do</h3><div className="mt-3"><CheckList items={sec.coverage.does} tone="yes" /></div></div>
                  <div><h3 className="font-bold">What we don’t do</h3><div className="mt-3"><CheckList items={sec.coverage.doesNot} tone="no" /></div></div>
                </div>
              )}
            </div>
          </Section>

          <Section id="features" title={sec.features.heading}><IconCards items={sec.features.items} /></Section>

          {landing ? (
            <>
              <Section id="steps" title={sec.steps.heading}><StepList items={sec.steps.items} /></Section>
              <Section id="areas" title={sec.industries.heading}><Chips items={sec.industries.items} label={sec.industries.heading} /></Section>
              <Section id="benefits" title={sec.benefits.heading}><IconCards items={sec.benefits.items} /></Section>
              <WhyChoose why={sec.why_stats} />
            </>
          ) : (
            <>
              <WhyChoose why={sec.why_stats} />
              <Section id="steps" title={sec.steps.heading}><StepList items={sec.steps.items} /></Section>
              <Section id="industries" title={sec.industries.heading}><Chips items={sec.industries.items} label={sec.industries.heading} /></Section>
              <Section id="benefits" title={sec.benefits.heading}><IconCards items={sec.benefits.items} /></Section>
            </>
          )}

          {s.faqs.length > 0 && <Section id="faq" title="Frequently asked questions"><FaqList faqs={s.faqs} /></Section>}
        </>
      )}
      <QuoteSection />
    </>
  )
}

function WhyChoose({ why }: { why: ServiceSections['why_stats'] }) {
  return (
    <Section id="why" title={why.heading}>
      <StatBand stats={why.stats} illustrative />
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {why.points.map((p) => <li key={p} className="rounded-md border border-line-soft bg-surface px-4 py-3">{p}</li>)}
      </ul>
    </Section>
  )
}
