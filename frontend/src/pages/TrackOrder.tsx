import { useQuery } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api, ApiError } from '../api'
import { DemoBanner } from '../components/auth/DemoBanner'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ShipmentCard } from '../components/tracking/ShipmentTimeline'
import { Button, EmptyState, ErrorState, Input, Loading } from '../components/ui'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.track)!

export default function TrackOrder() {
  const [params, setParams] = useSearchParams()
  const no = (params.get('no') ?? '').trim()
  const [input, setInput] = useState(no)
  const [error, setError] = useState('')

  const q = useQuery({
    queryKey: ['tracking', no],
    queryFn: () => api.tracking(no),
    enabled: no !== '',
    retry: (n, e) => !(e instanceof ApiError && e.status < 500) && n < 2,
  })

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const v = input.trim()
    if (!v) return setError('Enter a tracking number')
    setError('')
    setParams({ no: v })
  }

  const notFound = q.error instanceof ApiError && q.error.status === 404
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <DemoBanner />
      <div className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Track Your Order</h1>
        <p className="mt-3 text-muted">Enter your tracking number, for example <code>ONB-100001</code>.</p>
        <form onSubmit={onSubmit} noValidate className="mt-6 flex flex-wrap items-start gap-3">
          <div className="min-w-60 flex-1">
            <Input label="Tracking number" required value={input} error={error} onChange={(e) => setInput(e.target.value)} />
          </div>
          <Button type="submit" className="mt-6">Track</Button>
        </form>
        <div className="mt-6" aria-live="polite">
          {q.isFetching && <Loading label="Looking up your shipment…" />}
          {!q.isFetching && notFound && (
            <EmptyState title="We couldn't find that tracking number">
              Check the number and try again. Demo numbers look like ONB-100001.
            </EmptyState>
          )}
          {!q.isFetching && q.isError && !notFound && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
          {!q.isFetching && q.data && <ShipmentCard s={q.data} />}
        </div>
      </div>
    </>
  )
}
