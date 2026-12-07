import { CircleCheck, CirclePlus, MapPin, PackageCheck, Truck, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { Shipment } from '../../api/types'

const STATUS: Record<string, { label: string; icon: LucideIcon }> = {
  created: { label: 'Shipment created', icon: CirclePlus },
  picked_up: { label: 'Picked up', icon: PackageCheck },
  in_transit: { label: 'In transit', icon: Truck },
  out_for_delivery: { label: 'Out for delivery', icon: MapPin },
  delivered: { label: 'Delivered', icon: CircleCheck },
  exception: { label: 'Delivery exception', icon: TriangleAlert },
}
const statusLabel = (s: string) => STATUS[s]?.label ?? s.replace(/_/g, ' ')

const fmt = (iso: string) =>
  new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })

/** Ordered list; every step has an icon AND a text label, so status never relies on colour alone. */
export function ShipmentTimeline({ events }: { events: Shipment['events'] }) {
  return (
    <ol aria-label="Shipment history" className="mt-4 space-y-4 border-l-2 border-line pl-6">
      {events.map((e, i) => {
        const Icon = STATUS[e.status]?.icon ?? MapPin
        const bad = e.status === 'exception'
        return (
          <li key={`${e.status}-${e.occurred_at}`} className="relative" aria-current={i === events.length - 1 ? 'step' : undefined}>
            <span className={`absolute -left-[2.15rem] flex size-7 items-center justify-center rounded-full border-2 bg-surface ${bad ? 'border-danger text-danger' : 'border-line'}`}>
              <Icon size={14} aria-hidden="true" />
            </span>
            <p className="font-semibold">{statusLabel(e.status)}</p>
            <p className="text-sm text-muted">
              {e.location} · <time dateTime={e.occurred_at}>{fmt(e.occurred_at)}</time>
            </p>
            {e.note && <p className="text-sm">{e.note}</p>}
          </li>
        )
      })}
    </ol>
  )
}

export function ShipmentCard({ s, headingLevel = 2 }: { s: Shipment; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3'
  const Icon = STATUS[s.status]?.icon ?? MapPin
  return (
    <article className="rounded-xl2 border border-line-soft bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <H className="text-xl font-extrabold">{s.tracking_no}</H>
        <p className="inline-flex items-center gap-2 rounded-full border-2 border-line px-3 py-1 text-sm font-semibold">
          <Icon size={14} aria-hidden="true" /> {statusLabel(s.status)}
        </p>
      </div>
      <p className="mt-2 text-muted">
        {s.origin} → {s.destination}
        {s.eta && <> · ETA <time dateTime={s.eta}>{s.eta}</time></>}
      </p>
      <ShipmentTimeline events={s.events} />
    </article>
  )
}
