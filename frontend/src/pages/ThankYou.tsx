import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.thankYou)!

export default function ThankYou() {
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Thank You</h1>
        <p role="status" className="mt-4 text-lg text-muted">
          Thanks for your message — we are processing it and will contact you as soon as possible.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={ROUTES.home} className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-on-brand">Back to home</Link>
          <Link to={ROUTES.track} className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold">Track your order</Link>
        </div>
      </div>
    </>
  )
}
