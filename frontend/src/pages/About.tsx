import { Chips, IconCards, QuoteLink, StatBand } from '../components/content/blocks'
import { QuoteSection } from '../components/forms/QuoteSection'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Hero, Loading, Section } from '../components/ui'
import { useSite } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.about)!

export default function About() {
  const q = useSite()
  const d = q.data
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <Hero title="About onpace" sub="A Canadian 3PL and courier partner based in Oakville, Ontario — built on vetted drivers, honest pricing and visibility at every step." actions={<QuoteLink />} />
      {q.isLoading && <Loading />}
      {q.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={q.error} onRetry={() => q.refetch()} /></div>}
      {d && (
        <>
          <Section id="stats" title="onpace by the numbers"><StatBand stats={d.stats.about} illustrative={d.stats.illustrative} /></Section>
          <Section id="does" title="What we do"><IconCards items={d.about.does} /></Section>
          <Section id="serve" title="Who we serve"><Chips items={d.about.serve} label="Industries we serve" /></Section>
          <Section id="coverage" title="Where we deliver">
            <dl className="grid gap-4 md:grid-cols-2">
              {d.about.coverage.map((c) => (
                <div key={c.t} className="rounded-xl2 border border-line-soft bg-surface p-5">
                  <dt className="font-bold">{c.t}</dt>
                  <dd className="mt-1 text-muted">{c.d}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section id="advantage" title="Why teams choose onpace"><IconCards items={d.about.advantage_blocks} /></Section>
        </>
      )}
      <QuoteSection />
    </>
  )
}
