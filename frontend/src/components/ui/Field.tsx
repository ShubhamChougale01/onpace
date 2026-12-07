import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

type Shared = { label: string; error?: string; hint?: string }
const control =
  'mt-1 block min-h-11 w-full rounded-md border-2 border-line bg-surface px-4 py-2 text-fg placeholder:text-muted aria-[invalid=true]:border-danger'

function Wrap({ id, label, error, hint, required, children }: Shared & { id: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && <span aria-hidden="true" className="text-danger"> *</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="text-xs text-muted">{hint}</p>}
      {children}
      {/* live region always mounted so screen readers announce changes */}
      <p id={`${id}-err`} role="alert" aria-live="polite" className="min-h-5 text-sm text-danger">{error}</p>
    </div>
  )
}

function describe(id: string, hint?: string) {
  return hint ? `${id}-hint ${id}-err` : `${id}-err`
}

export function Input({ label, error, hint, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={rest.required}>
      <input id={id} aria-invalid={!!error} aria-describedby={describe(id, hint)} className={control} {...rest} />
    </Wrap>
  )
}

export function Select({ label, error, hint, children, ...rest }: Shared & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={rest.required}>
      <select id={id} aria-invalid={!!error} aria-describedby={describe(id, hint)} className={control} {...rest}>
        {children}
      </select>
    </Wrap>
  )
}

export function Textarea({ label, error, hint, ...rest }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Wrap id={id} label={label} error={error} hint={hint} required={rest.required}>
      <textarea id={id} rows={4} aria-invalid={!!error} aria-describedby={describe(id, hint)} className={control} {...rest} />
    </Wrap>
  )
}
