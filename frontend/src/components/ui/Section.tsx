import type { ReactNode } from 'react'

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id?: string
  title: string
  intro?: string
  children: ReactNode
}) {
  const headingId = id ? `${id}-h` : undefined
  return (
    <section id={id} aria-labelledby={headingId} className="mx-auto max-w-6xl px-6 py-16">
      <h2 id={headingId} className="text-3xl font-extrabold">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}
