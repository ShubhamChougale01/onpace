import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export interface FieldDef {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea'
  required?: boolean
  half?: boolean
  autoComplete?: string
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function DynamicForm({ fields, submit, id, note }: { fields: FieldDef[]; submit: string; id: string; note?: string }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [vals, setVals] = useState<Record<string, string>>({})
  const [errs, setErrs] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    for (const f of fields) {
      const v = (vals[f.name] || '').trim()
      if (f.required && !v) e[f.name] = `${f.label.replace('*', '')} is required.`
      else if (v && f.type === 'email' && !EMAIL.test(v)) e[f.name] = 'Enter a valid email address.'
      else if (v && f.type === 'tel' && v.replace(/\D/g, '').length < 10) e[f.name] = 'Enter a valid phone number.'
    }
    return e
  }

  return (
    <form
      noValidate
      aria-label={id}
      onSubmit={(ev) => {
        ev.preventDefault()
        const e = validate()
        setErrs(e)
        if (Object.keys(e).length) {
          const first = fields.find((f) => e[f.name])
          document.getElementById(`${id}-${first!.name}`)?.focus()
          return
        }
        navigate('/trank-you/', { state: { from: pathname } })
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      {/* hidden page-tracking fields, as on the live WPForms */}
      <input type="hidden" name="page_url" value={pathname} />
      {fields.map((f) => {
        const fid = `${id}-${f.name}`
        const err = errs[f.name]
        const common = {
          id: fid, name: f.name, className: `field ${err ? 'border-red-500' : ''}`,
          'aria-invalid': !!err, 'aria-describedby': err ? `${fid}-err` : undefined,
          'aria-required': f.required, autoComplete: f.autoComplete,
          value: vals[f.name] || '',
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setVals((v) => ({ ...v, [f.name]: e.target.value })),
        }
        return (
          <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <label htmlFor={fid} className="label">{f.label}{f.required && <span aria-hidden className="text-link"> *</span>}</label>
            {f.type === 'textarea' ? <textarea rows={4} {...common} /> : <input type={f.type || 'text'} {...common} />}
            {err && <p id={`${fid}-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-600 dark:text-red-400">{err}</p>}
          </div>
        )
      })}
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-accent">{submit}</button>
        {note && <p className="text-sm text-muted">{note}</p>}
      </div>
    </form>
  )
}

export const quoteFields: FieldDef[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
  { name: 'from', label: 'Moving From', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'to', label: 'Moving To', required: true },
  { name: 'message', label: 'Message', type: 'textarea', half: false },
]

export function QuoteForm({ id = 'quote', title = 'Get in Touch', sub = "Let's Get Moving! Tell us where your shipment is going and we'll respond fast." }: { id?: string; title?: string; sub?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="container-x">
        <div className="relative grid gap-10 overflow-hidden rounded-[28px] bg-navy p-8 text-white shadow-lift sm:p-12 lg:grid-cols-5">
          <div className="mesh absolute inset-0 opacity-60" aria-hidden />
          <div className="relative lg:col-span-2">
            <p className="eyebrow !text-accent">Request Quote</p>
            <h2 id={`${id}-title`} className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h2>
            <p className="mt-4 text-white/80">{sub}</p>
            <p className="mt-6 text-sm text-white/70">Prefer to talk? Call <a className="font-bold text-white underline" href="tel:+19058132188">+1-905-813-2188</a></p>
          </div>
          <div className="relative rounded-card bg-surface p-6 text-fg sm:p-8 lg:col-span-3">
            <DynamicForm id={`${id}-f`} fields={quoteFields} submit="Request Quote" />
          </div>
        </div>
      </div>
    </section>
  )
}
