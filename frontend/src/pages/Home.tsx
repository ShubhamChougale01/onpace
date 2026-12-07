import { Link } from 'react-router-dom'
import { IconCards, QuoteLink, StatBand, StepList } from '../components/content/blocks'
import { PostCard } from '../components/blog/PostCard'
import { QuoteSection } from '../components/forms/QuoteSection'
import { Seo } from '../components/layout/Seo'
import { Card, ErrorState, Hero, Loading, Reveal, Section, Tabs, TrustedMarks } from '../components/ui'
import { useBlog, useSite } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.home)!
const HEADLINE = 'Simplify your logistics — partner with us for reliable logistics solutions!'

export default function Home() {
  const site = useSite()
  const posts = useBlog({ page_size: 3 })
  const d = site.data
  const h = d?.home

  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Hero
        title={d?.contact.tagline ?? HEADLINE}
        sub="Same-day, next-day, rush and dedicated courier delivery across the GTA — with the tracking, vetting and support to back it up."
        actions={
          <>
            <QuoteLink />
            <Link to={ROUTES.services} className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold hover:bg-surface-2">Explore services</Link>
          </>
        }
      />
      {site.isLoading && <Loading label="Loading…" />}
      {site.isError && <div className="mx-auto max-w-6xl px-6 py-10"><ErrorState error={site.error} onRetry={() => site.refetch()} /></div>}
      {d && h && (
        <>
          <Section id="advantage" title="The onpace advantage"><IconCards items={h.advantage} /></Section>
          <Section id="proven" title="Proven solutions for every delivery"><IconCards items={h.proven} /></Section>
          <Section id="trusted" title="Trusted by growing Canadian brands"><TrustedMarks /></Section>
          <Section id="stats" title="Backed by 20 years of delivery"><StatBand stats={d.stats.home} illustrative={d.stats.illustrative} /></Section>
          <Section id="how" title="How it works"><StepList items={h.how_it_works} /></Section>
          <Section id="explorer" title="Explore our services">
            <Tabs
              label="Service categories"
              tabs={h.explorer.tabs.map((t) => ({
                id: t.id,
                label: t.label,
                content: (
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {t.items.map((i) => (
                      <li key={i.title}>
                        <Card className="h-full">
                          <h3 className="font-bold"><Link to={i.to} className="hover:underline">{i.title}</Link></h3>
                          <p className="mt-1 text-muted">{i.desc}</p>
                        </Card>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </Section>
          <section aria-labelledby="awards-h" className="mx-auto max-w-6xl px-6 py-8">
            <div className="rounded-xl2 bg-brand p-8 text-on-brand">
              <h2 id="awards-h" className="text-2xl font-extrabold">{d.awards.title}</h2>
              <p className="mt-2 max-w-2xl opacity-90">{d.awards.body}</p>
            </div>
          </section>
          <Section id="timeline" title="Our journey">
            <ol className="space-y-4 border-l-2 border-line pl-6">
              {d.timeline.items.map((t) => (
                <li key={t.year} className="relative">
                  <span aria-hidden="true" className="absolute -left-[1.95rem] top-1.5 size-3 rounded-full bg-brand" />
                  <p className="font-display font-extrabold">{t.year}</p>
                  <p className="text-muted">{t.text}</p>
                </li>
              ))}
            </ol>
            {d.timeline.illustrative && <p className="mt-3 text-xs text-muted">Milestones are illustrative for this prototype.</p>}
          </Section>
          <Section id="solutions" title="Last-mile and mid-mile solutions">
            <IconCards items={h.mile} to={(_, i) => h.mile_links[i]} />
          </Section>
        </>
      )}
      <Section id="latest" title="Latest from the blog">
        {posts.isLoading && <Loading label="Loading articles…" />}
        {posts.isError && <ErrorState error={posts.error} onRetry={() => posts.refetch()} />}
        {posts.data && (
          <ul className="grid gap-5 md:grid-cols-3">
            {posts.data.items.slice(0, 3).map((p) => (
              <li key={p.slug}><Reveal className="h-full"><PostCard p={p} /></Reveal></li>
            ))}
          </ul>
        )}
      </Section>
      <QuoteSection />
    </>
  )
}
