import { MapPin, Menu, Phone } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSite } from '../../hooks/queries'
import { afterServicesNav, mainNav, ROUTES } from '../../lib/routes'
import { Logo } from '../ui/Logo'
import { FacebookIcon, LinkedinIcon } from '../ui/Social'
import { FALLBACK_CONTACT } from '../../lib/contact'
import { ThemeToggle } from '../ui/ThemeToggle'
import { MegaMenu } from './MegaMenu'
import { MobileDrawer } from './MobileDrawer'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-md px-3 font-semibold hover:bg-surface-2 ${isActive ? 'text-link underline underline-offset-8' : ''}`

export default function Header() {
  const [drawer, setDrawer] = useState(false)
  const { data } = useSite()
  const c = { ...FALLBACK_CONTACT, ...(data?.contact ?? {}) }
  const menuBtn = useRef<HTMLButtonElement>(null)
  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-line-soft bg-bg/90 backdrop-blur">
      <div className="bg-brand-base text-white" style={{ background: 'var(--brand-base)' }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-6 py-1.5 text-sm">
          <a href={c.phoneHref} className="inline-flex min-h-8 items-center gap-2 hover:underline"><Phone size={14} aria-hidden="true" />{c.phone}</a>
          <ul className="flex items-center gap-4">
            <li><a href={data?.socials.facebook ?? 'https://www.facebook.com/'} aria-label="onpace on Facebook" className="inline-flex size-8 items-center justify-center"><FacebookIcon size={16} /></a></li>
            <li><a href={data?.socials.linkedin ?? 'https://www.linkedin.com/'} aria-label="onpace on LinkedIn" className="inline-flex size-8 items-center justify-center"><LinkedinIcon size={16} /></a></li>
            <li><a href={c.mapUrl} className="inline-flex min-h-8 items-center gap-1 hover:underline"><MapPin size={14} aria-hidden="true" />Find us</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link to={ROUTES.home} aria-label="onpace home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((l) => <NavLink key={l.to} to={l.to} end className={navClass}>{l.label}</NavLink>)}
          <MegaMenu />
          {afterServicesNav.map((l) => <NavLink key={l.to} to={l.to} className={navClass}>{l.label}</NavLink>)}
          <NavLink to={ROUTES.login} className={navClass}>Customer Login</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Link to={ROUTES.track} className="hidden min-h-11 items-center rounded-full bg-accent px-5 font-semibold text-on-accent hover:brightness-105 sm:inline-flex">Track Your Order</Link>
          <ThemeToggle />
          <button ref={menuBtn} type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => setDrawer(true)} className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line lg:hidden">
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </header>
  )
}
