import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, MapPin, ChevronDown, Menu, X, Moon, Sun, LogIn, PackageSearch } from 'lucide-react'
import { site, mainNav, afterServicesNav, primaryServices, needServices, industryServices, type NavLink as NL } from '../data/site'
import { LogoMark, Facebook } from './ui'

const THEME_KEY = 'onpace-theme'
const readSaved = () => { try { return localStorage.getItem(THEME_KEY) } catch { return null } }

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#11100E' : '#F4F7FF')
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  // With no saved choice, follow the system setting live.
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => { if (!readSaved()) { applyTheme(e.matches); setDark(e.matches) } }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  const toggle = () => {
    const next = !dark
    setDark(next)
    applyTheme(next)
    try { localStorage.setItem(THEME_KEY, next ? 'dark' : 'light') } catch { /* ignore */ }
  }
  return (
    <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-surface transition hover:border-brand hover:text-link">
      {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
    </button>
  )
}

const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-surface-2 ${isActive ? 'bg-brand/10 text-link' : ''}`

function MegaMenu() {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<NL>(primaryServices[0])
  const ref = useRef<HTMLLIElement>(null)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  const group = (title: string, links: NL[], hub: string) => (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-link">
        <Link to={hub} className="hover:underline">{title}</Link>
      </p>
      <ul className="space-y-0.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} onMouseEnter={() => setPreview(l)} onFocus={() => setPreview(l)}
              className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-surface-2 hover:text-link">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold hover:bg-surface-2">
        Services <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[min(980px,92vw)] -translate-x-1/2 pt-3">
          <div className="page-enter panel-solid grid grid-cols-[1fr_1fr_1fr_1.1fr] gap-6 p-7">
            {group('Primary Services', primaryServices, '/primary-services/')}
            {group('For your Need', needServices, '/for-your-need/')}
            {group('For your Industry', industryServices, '/for-your-industry/')}
            <div className="mesh flex flex-col justify-between rounded-2xl p-5 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">Preview</p>
                <p className="mt-2 font-display text-lg font-bold">{preview.label}</p>
                <p className="mt-2 text-sm text-white/80">{preview.blurb ?? 'Industry-specific logistics, from LTL to pharma.'}</p>
              </div>
              <Link to="/services/" className="mt-5 text-sm font-bold text-accent hover:underline">View all services →</Link>
            </div>
          </div>
        </div>
      )}
    </li>
  )
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [openG, setOpenG] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  const groups: [string, NL[]][] = [['Primary Services', primaryServices], ['For your Need', needServices], ['For your Industry', industryServices]]
  const item = 'block rounded-xl px-4 py-3 font-semibold hover:bg-surface-2'
  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Main menu">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <div className="page-enter absolute right-0 top-0 flex h-full w-[min(380px,100%)] flex-col overflow-y-auto bg-surface p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-display text-lg font-bold">Menu</span>
          <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line"><X className="h-5 w-5" aria-hidden /></button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {mainNav.map((l) => <li key={l.to}><Link className={item} to={l.to}>{l.label}</Link></li>)}
            <li>
              <Link className={item} to="/services/">Services hub</Link>
              {groups.map(([t, ls]) => (
                <div key={t}>
                  <button aria-expanded={openG === t} onClick={() => setOpenG(openG === t ? null : t)} className={`${item} flex w-full cursor-pointer items-center justify-between text-left text-muted`}>
                    {t}<ChevronDown className={`h-4 w-4 transition ${openG === t ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                  {openG === t && <ul className="mb-2 ml-3 border-l border-line pl-2">{ls.map((l) => <li key={l.to}><Link className="block rounded-lg px-3 py-2 text-sm hover:bg-surface-2" to={l.to}>{l.label}</Link></li>)}</ul>}
                </div>
              ))}
            </li>
            {afterServicesNav.map((l) => <li key={l.to}><Link className={item} to={l.to}>{l.label}</Link></li>)}
            <li><Link className={item} to="/customer-login/">Customer Login</Link></li>
          </ul>
        </nav>
        <Link to="/track-your-order/" className="btn btn-accent mt-4">Track Your Order</Link>
        <a href={site.phoneHref} className="mt-4 text-center text-sm font-semibold text-link">{site.phone}</a>
      </div>
    </div>
  )
}

export default function Header() {
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setDrawer(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const link = 'flex items-center gap-1.5 hover:text-accent'
  return (
    <>
      <div className="bg-navy text-xs text-white/85">
        <div className="container-x flex items-center justify-between gap-4 py-2">
          <a href={site.phoneHref} className={link}><Phone className="h-3.5 w-3.5" aria-hidden />{site.phone}</a>
          <div className="flex items-center gap-5">
            <a href={site.facebook} className={link} aria-label="Facebook"><Facebook className="h-3.5 w-3.5" aria-hidden /><span className="hidden sm:inline">Facebook</span></a>
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className={link}><MapPin className="h-3.5 w-3.5" aria-hidden />2770 Plymouth Dr, Oakville</a>
          </div>
        </div>
      </div>
      <header className={`glass-bar sticky top-0 z-50 transition-shadow ${scrolled ? 'shadow-soft' : ''}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="onpace — home">
            <LogoMark />
            <span className="font-display text-xl font-extrabold tracking-tight"><span className="text-link">onpace</span></span>
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((l) => <li key={l.to}><NavLink to={l.to} end className={navCls}>{l.label}</NavLink></li>)}
              <MegaMenu />
              {afterServicesNav.map((l) => <li key={l.to}><NavLink to={l.to} className={navCls}>{l.label}</NavLink></li>)}
              <li><NavLink to="/customer-login/" className={navCls}><span className="inline-flex items-center gap-1.5"><LogIn className="h-4 w-4" aria-hidden />Customer Login</span></NavLink></li>
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/track-your-order/" className="btn btn-accent hidden !py-2.5 sm:inline-flex"><PackageSearch className="h-4 w-4" aria-hidden />Track Your Order</Link>
            <button onClick={() => setDrawer(true)} aria-label="Open menu" aria-haspopup="dialog" className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line lg:hidden"><Menu className="h-5 w-5" aria-hidden /></button>
          </div>
        </div>
      </header>
      {drawer && <MobileDrawer onClose={() => setDrawer(false)} />}
    </>
  )
}
