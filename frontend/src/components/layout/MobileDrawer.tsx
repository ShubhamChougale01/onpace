import { X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { afterServicesNav, mainNav, megaGroups, ROUTES } from '../../lib/routes'
import { Logo } from '../ui/Logo'

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'

/** Modal drawer: focus moves in on open, Tab is trapped, Esc closes, focus returns to the opener. */
export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [open])

  if (!open) return null

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
    if (e.key !== 'Tab') return
    const f = Array.from(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
    if (!f.length) return
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  const link = 'block rounded-md px-3 py-3 font-semibold hover:bg-surface-2'
  return (
    <div className="fixed inset-0 z-[60] lg:hidden" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Main menu" className="absolute right-0 top-0 flex h-full w-[min(24rem,90vw)] flex-col overflow-y-auto bg-surface p-5 shadow-[var(--shadow-lift)]">
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={onClose} className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-6">
          <ul>
            {mainNav.map((l) => <li key={l.to}><Link className={link} to={l.to} onClick={onClose}>{l.label}</Link></li>)}
            {megaGroups.map((g) => (
              <li key={g.id}>
                <details className="group">
                  <summary className={`${link} cursor-pointer list-none`}>{g.title}</summary>
                  <ul className="ml-3 border-l border-line-soft pl-3">
                    {g.links.map((l) => <li key={l.to}><Link className="block px-2 py-2.5" to={l.to} onClick={onClose}>{l.label}</Link></li>)}
                  </ul>
                </details>
              </li>
            ))}
            {afterServicesNav.map((l) => <li key={l.to}><Link className={link} to={l.to} onClick={onClose}>{l.label}</Link></li>)}
            <li><Link className={link} to={ROUTES.login} onClick={onClose}>Customer Login</Link></li>
          </ul>
        </nav>
        <Link to={ROUTES.track} onClick={onClose} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 font-semibold text-on-accent">
          Track Your Order
        </Link>
      </div>
    </div>
  )
}
