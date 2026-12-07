import { FreightForm } from '../components/forms/forms'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.freight)!

export default function FreightPage() {
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Request a freight quote</h1>
        <p className="mt-4 max-w-2xl text-muted">Tell us the route, weight and service you need. We will come back with a price.</p>
        <div className="mt-8 max-w-3xl rounded-xl2 border border-line-soft bg-surface p-6 sm:p-8"><FreightForm /></div>
      </div>
    </>
  )
}
