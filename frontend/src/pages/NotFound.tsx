import { Link } from 'react-router-dom'
import { Seo } from '../components/layout/Seo'
import { ROUTES } from '../lib/routes'

const links = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Services', to: ROUTES.services },
  { label: 'Get a Quote', to: ROUTES.quote },
  { label: 'Track Your Order', to: ROUTES.track },
  { label: 'Latest Articles', to: ROUTES.blog },
  { label: 'FAQs', to: ROUTES.faqs },
  { label: 'Contact Us', to: ROUTES.contact },
]

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <Seo title="Page not found" description="The page you are looking for does not exist." />
      <h1 className="text-[length:var(--text-3xl)] font-extrabold">Page not found</h1>
      <p className="mt-4 text-muted">We could not find that page. It may have moved, or the link may be mistyped. Try one of these instead:</p>
      <ul aria-label="Helpful links" className="mt-8 flex flex-wrap justify-center gap-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-5 font-semibold hover:bg-surface-2">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
