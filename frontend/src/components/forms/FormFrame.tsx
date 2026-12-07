import type { ReactNode } from 'react'
import { Button } from '../ui'
import type { FormState } from './useFormSubmit'

type FrameForm = Omit<FormState, 'field'> & { field: (name: 'website') => ReturnType<FormState['field']> }

/** <form> chrome: honeypot, polite error summary, submit button disabled while pending. */
export function FormFrame({ form, submitLabel, children }: { form: FrameForm; submitLabel: string; children: ReactNode }) {
  const messages = Object.values(form.errors)
  return (
    <form ref={form.formRef} onSubmit={form.onSubmit} noValidate className="space-y-2">
      {children}
      {/* Honeypot: off-screen, skipped by keyboard and assistive tech. Bots fill it; people never do. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...form.field('website')} />
        </label>
      </div>
      <div aria-live="polite" className="min-h-6 text-sm text-danger" data-testid={`${form.kind}-summary`}>
        {messages.length > 0 && (
          <>
            <p className="font-semibold">
              {messages.length === 1 ? 'Please fix 1 problem:' : `Please fix ${messages.length} problems:`}
            </p>
            <ul className="list-disc pl-5">
              {messages.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </>
        )}
        {form.formError && <p className="font-semibold">{form.formError}</p>}
      </div>
      <Button type="submit" disabled={form.pending} aria-busy={form.pending}>
        {form.pending ? 'Sending…' : submitLabel}
      </Button>
    </form>
  )
}
