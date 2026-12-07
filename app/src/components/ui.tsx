import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { icons, ChevronDown, ChevronRight, BadgeCheck } from 'lucide-react'
import type { FAQ } from '../data/site'
import { Reveal } from './hooks'

export function Icon({ name, className = 'h-6 w-6' }: { name?: string; className?: string }) {
  const C = (name && (icons as Record<string, React.ComponentType<{ className?: string }>>)[name]) || BadgeCheck
  return <C className={className} aria-hidden />
}

export function IconBadge({ name }: { name?: string }) {
  return (
    <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-link">
      <Icon name={name} />
    </span>
  )
}

export function Breadcrumbs({ trail }: { trail: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-white/75">
        <li><Link to="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
        {trail.map((t, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            {t.to ? <Link to={t.to} className="hover:text-white hover:underline underline-offset-4">{t.label}</Link> : <span aria-current="page" className="text-white">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({ title, sub, trail, children }: { title: string; sub?: string; trail: { label: string; to?: string }[]; children?: React.ReactNode }) {
  return (
    <header className="mesh relative overflow-hidden text-white">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-30" aria-hidden preserveAspectRatio="none" viewBox="0 0 1200 300">
        <path className="route-dash" d="M-20 240 C 250 60, 450 300, 700 150 S 1100 40, 1240 120" stroke="#fff" strokeWidth="2" fill="none" />
      </svg>
      <div className="container-x relative py-14 sm:py-20">
        <Breadcrumbs trail={trail} />
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg text-white/80">{sub}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}

export function SectionHead({ eyebrow, title, sub, center }: { eyebrow?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {sub && <p className="lead mt-4">{sub}</p>}
    </Reveal>
  )
}

export function Accordion({ items }: { items: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={i}>
            <h3 className="font-sans text-base tracking-normal">
              <button
                id={`${id}-h${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-semibold hover:bg-surface-2"
              >
                {f.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-link transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-h${i}`} hidden={!isOpen} className="px-6 pb-6 text-muted">
              {f.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="16" className="fill-brand" />
      <path d="M14 42 L30 25 L38 33 L50 20" className="stroke-on-primary" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="42" r="4" className="fill-on-primary" />
    </svg>
  )
}

export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={`Placeholder: ${label}`} className={`grid place-items-center rounded-card border-2 border-dashed border-line bg-surface-2 p-6 text-center text-sm font-semibold text-muted ${className}`}>
      {label}
    </div>
  )
}

type SvgP = { className?: string }
export const Facebook = ({ className }: SvgP) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8S15.7 3.5 14.4 3.5c-2.7 0-4.4 1.6-4.4 4.5v2.5H7.3v3.3H10V22h3.5z" /></svg>
export const Linkedin = ({ className }: SvgP) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-4V9.75z" /></svg>
export const Instagram = ({ className }: SvgP) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
