import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { Badge } from '../components/ui'
import { pages, ROUTES } from '../lib/routes'

const COPY = {
  [ROUTES.cart]: { heading: 'Your cart is empty', body: 'onpace does not sell products online. To book a delivery, request a quote and our team will confirm the details with you.' },
  [ROUTES.checkout]: { heading: 'Checkout is not available', body: 'There is nothing to pay for here: this is a placeholder page, and no payment details are collected anywhere on this site.' },
} as const

/** Cart / Checkout stand-ins: clearly labelled demo, no payment inputs. */
export default function DemoShell({ path }: { path: keyof typeof COPY }) {
  const page = pages.find((p) => p.path === path)!
  const c = COPY[path]
  return (
    <>
      <Seo title={page.title} description={page.description} path={path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[length:var(--text-3xl)] font-extrabold">{page.title}</h1>
          <Badge>Demo</Badge>
        </div>
        <p role="note" className="mt-5 rounded-md border-2 border-line bg-surface-2 px-4 py-3 text-sm">
          <strong>Demo page.</strong> This is a prototype stand-in. It has no products, prices or payment fields.
        </p>
        <h2 className="mt-10 text-2xl font-extrabold">{c.heading}</h2>
        <p className="mt-3 text-lg text-muted">{c.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={ROUTES.quote} className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:brightness-105">Get a Quote</Link>
          <Link to={ROUTES.services} className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold hover:bg-surface-2">Browse services</Link>
        </div>
      </div>
    </>
  )
}
