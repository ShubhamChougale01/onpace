import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaqList } from '../components/content/blocks'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ErrorState, Loading, Section } from '../components/ui'
import { useFaqs } from '../hooks/queries'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.faqs)!

export default function Faqs() {
  const q = useFaqs('global')
  const faqs = q.data ?? []
  const jsonLd = faqs.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      {jsonLd && <Helmet><script type="application/ld+json">{JSON.stringify(jsonLd)}</script></Helmet>}
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Frequently Asked Questions About onpace</h1>
        <p className="mt-3 text-muted">Quick answers about our services, coverage, tracking and quotes.</p>
      </div>
      <Section id="questions" title="Your questions, answered">
        {q.isLoading && <Loading label="Loading questions…" />}
        {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {faqs.length > 0 && <FaqList faqs={faqs} />}
        <p className="mt-8 text-lg">
          Still have a question? <Link className="font-semibold text-link underline" to={ROUTES.contact}>Contact us</Link> or{' '}
          <Link className="font-semibold text-link underline" to={ROUTES.quote}>get a quote</Link>.
        </p>
      </Section>
    </>
  )
}
