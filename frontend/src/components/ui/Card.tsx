import type { HTMLAttributes } from 'react'

export function Card({ glass = true, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { glass?: boolean }) {
  return (
    <div
      className={`rounded-xl2 p-6 ${glass ? 'glass' : 'border border-line-soft bg-surface shadow-[var(--shadow-soft)]'} ${className}`}
      {...rest}
    />
  )
}
