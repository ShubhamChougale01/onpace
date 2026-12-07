import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { megaGroups, ROUTES } from '../../lib/routes'

/**
 * Services mega-menu. Disclosure pattern: the button toggles aria-expanded; Enter/Space opens,
 * Esc closes and returns focus to the button, arrow keys move between links, Tab leaves naturally.
 */
export function MegaMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()
  const hoverTimer = useRef<number>(0)
  // Hover opens the panel; a click then "pins" it. Without this, hover-then-click would toggle it shut.
  const pinned = useRef(false)

  const links = () => Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [])

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) { pinned.current = false; setOpen(false) } }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      pinned.current = false
      setOpen(false)
      btn.current?.focus()
      return
    }
    const target = e.target as HTMLElement
    if (target === btn.current && e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      requestAnimationFrame(() => links()[0]?.focus())
      return
    }
    if (!open || target === btn.current) return
    const all = links()
    const i = all.indexOf(target as HTMLAnchorElement)
    const move = (n: number) => { e.preventDefault(); all[(n + all.length) % all.length]?.focus() }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move(i + 1)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move(i - 1)
    else if (e.key === 'Home') move(0)
    else if (e.key === 'End') move(all.length - 1)
  }

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => { if (!root.current?.contains(e.relatedTarget as Node | null)) { pinned.current = false; setOpen(false) } }}
      onMouseEnter={() => { window.clearTimeout(hoverTimer.current); setOpen(true) }}
      onMouseLeave={() => { hoverTimer.current = window.setTimeout(() => { pinned.current = false; setOpen(false) }, 150) }}
    >
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (open && pinned.current) { pinned.current = false; setOpen(false) }
          else { pinned.current = true; setOpen(true) }
        }}
        className="inline-flex min-h-11 items-center gap-1 rounded-md px-3 font-semibold hover:bg-surface-2"
      >
        Services <ChevronDown size={16} aria-hidden="true" className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        ref={panel}
        id={id}
        hidden={!open}
        className="glass absolute left-1/2 top-full z-50 mt-2 w-[min(64rem,92vw)] -translate-x-1/2 rounded-xl2 bg-surface p-6 shadow-[var(--shadow-lift)]"
      >
        <div className="grid gap-8 md:grid-cols-3">
          {megaGroups.map((g) => (
            <section key={g.id} aria-labelledby={`${id}-${g.id}`}>
              <h2 id={`${id}-${g.id}`} className="font-display text-sm font-bold uppercase tracking-wide text-muted">
                <Link to={g.hub} onClick={() => setOpen(false)} className="hover:underline">{g.title}</Link>
              </h2>
              <ul className="mt-3 space-y-1">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} onClick={() => setOpen(false)} className="block rounded-md px-2 py-1.5 hover:bg-surface-2">
                      <span className="font-semibold">{l.label}</span>
                      {l.blurb && <span className="block text-xs text-muted">{l.blurb}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-6 border-t border-line-soft pt-4 text-sm">
          <Link to={ROUTES.services} onClick={() => setOpen(false)} className="font-semibold text-link underline">View all services</Link>
        </p>
      </div>
    </div>
  )
}
