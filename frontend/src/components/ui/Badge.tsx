import type { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line-soft bg-surface-2 px-3 py-1 text-xs font-semibold text-fg">
      {children}
    </span>
  )
}
