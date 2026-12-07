import { Info } from 'lucide-react'

/** Shown on every login / tracking / account page: this is seeded demo data, not the real TMS. */
export function DemoBanner() {
  return (
    <aside aria-label="Demo notice" className="mx-auto mt-6 flex max-w-6xl items-start gap-2 rounded-md border-2 border-line bg-surface-2 px-4 py-3 text-sm">
      <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p>
        <strong>Demo data.</strong> This page is a prototype stand-in for the customer portal. Nothing here is a real
        shipment or account.
      </p>
    </aside>
  )
}
