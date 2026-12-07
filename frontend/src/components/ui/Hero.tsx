import type { ReactNode } from 'react'
import { RouteLines } from './RouteLines'

export function Hero({ title, sub, actions }: { title: string; sub: string; actions?: ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_top_left,var(--color-surface-2),var(--color-bg)_60%)]">
      <RouteLines />
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <h1 className="max-w-3xl text-[length:var(--text-3xl)] font-extrabold">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{sub}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  )
}
