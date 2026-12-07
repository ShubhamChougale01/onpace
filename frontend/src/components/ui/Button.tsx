import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'accent' | 'ghost'
const styles: Record<Variant, string> = {
  primary: 'bg-brand text-on-brand hover:brightness-110',
  accent: 'bg-accent text-on-accent hover:brightness-105',
  ghost: 'border-2 border-line text-fg hover:bg-surface-2',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-semibold transition disabled:opacity-60 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
