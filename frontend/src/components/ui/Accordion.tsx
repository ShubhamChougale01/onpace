import { useId, useState } from 'react'

export type AccordionItem = { id: string; question: string; answer: string }

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const base = useId()
  return (
    <div className="divide-y divide-line-soft rounded-xl2 border border-line-soft bg-surface">
      {items.map((it) => {
        const isOpen = open === it.id
        const panel = `${base}-${it.id}`
        return (
          <div key={it.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
              >
                {it.question}
                <span aria-hidden="true" className="text-xl">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            <div id={panel} role="region" hidden={!isOpen} className="px-5 pb-5 text-muted">
              {it.answer}
            </div>
          </div>
        )
      })}
    </div>
  )
}
