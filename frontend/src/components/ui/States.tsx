import type { ReactNode } from 'react'
import { ApiError } from '../../api'

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return <p role="status" className="p-8 text-muted">{label}</p>
}
export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const msg = error instanceof ApiError ? error.message : 'Something went wrong.'
  return (
    <div role="alert" className="rounded-md border-2 border-danger p-6 text-danger">
      <p className="font-semibold">{msg}</p>
      {onRetry && <button type="button" onClick={onRetry} className="mt-3 underline">Try again</button>}
    </div>
  )
}
export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl2 border border-dashed border-line p-10 text-center">
      <p className="font-display text-xl font-bold">{title}</p>
      {children && <div className="mt-2 text-muted">{children}</div>}
    </div>
  )
}
