import { Check, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Faq, Item, Stat } from '../../api/types'
import { iconFor } from '../../lib/icons'
import { Accordion, Card, CountUp, Reveal } from '../ui'

/** Responsive grid of icon cards. Titles are h3 — place inside a Section (h2). */
export function IconCards({ items, to }: { items: Item[]; to?: (i: Item, idx: number) => string | undefined }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, idx) => {
        const Icon = iconFor(it.icon)
        const href = to?.(it, idx)
        return (
          <li key={it.title}>
            <Reveal className="h-full">
              <Card className="h-full">
                <Icon size={28} className="text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">
                  {href ? <Link to={href} className="hover:underline">{it.title}</Link> : it.title}
                </h3>
                <p className="mt-2 text-muted">{it.desc}</p>
              </Card>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}

export function StatBand({ stats, illustrative = false }: { stats: Stat[]; illustrative?: boolean }) {
  return (
    <>
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl2 border border-line-soft bg-surface p-6 text-center">
            <dd className="order-first font-display text-4xl font-extrabold text-brand"><CountUp value={s.value} /></dd>
            <dt className="mt-1 text-sm font-semibold text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
      {illustrative && <p className="mt-3 text-xs text-muted">Figures are illustrative for this prototype.</p>}
    </>
  )
}

/** Numbered process; the number is visible text, not just decoration. */
export function StepList({ items }: { items: Item[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-xl2 border border-line-soft bg-surface p-5">
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand font-display font-extrabold text-on-brand">{i + 1}</span>
          <div>
            <h3 className="font-bold"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
            <p className="mt-1 text-muted">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-3">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">{t}</li>
      ))}
    </ul>
  )
}

export function CheckList({ items, tone }: { items: string[]; tone: 'yes' | 'no' }) {
  const Icon = tone === 'yes' ? Check : X
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-2">
          <Icon size={18} className={`mt-1 shrink-0 ${tone === 'yes' ? 'text-brand' : 'text-danger'}`} aria-hidden="true" />
          <span><span className="sr-only">{tone === 'yes' ? 'We do: ' : 'We do not: '}</span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return <Accordion items={faqs.map((f) => ({ id: String(f.id), question: f.question, answer: f.answer }))} />
}

/** "Get a Quote" jump link: scrolls to the page's quote form. */
export function QuoteLink({ variant = 'accent' }: { variant?: 'accent' | 'ghost' }) {
  const cls = variant === 'accent' ? 'bg-accent text-on-accent hover:brightness-105' : 'border-2 border-line hover:bg-surface-2'
  return (
    <Link to={{ hash: 'quote' }} className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 font-semibold transition ${cls}`}>
      Get a Quote
    </Link>
  )
}
