import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api, ApiError } from '../api'
import { DemoBanner } from '../components/auth/DemoBanner'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { ShipmentCard } from '../components/tracking/ShipmentTimeline'
import { Button, EmptyState, ErrorState, Loading } from '../components/ui'
import { useAuth } from '../lib/authContext'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.account)!

function Account() {
  const { token, user, logout } = useAuth()
  const isCustomer = user?.role === 'customer'
  const q = useQuery({
    queryKey: ['my-shipments', user?.id],
    queryFn: () => api.myShipments(token!),
    enabled: isCustomer && !!token,
    retry: false,
  })
  // Expired or revoked token: drop the session; ProtectedRoute then redirects to login.
  useEffect(() => {
    if (q.error instanceof ApiError && q.error.status === 401) logout()
  }, [q.error, logout])

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">My Account</h1>
        <Button variant="ghost" onClick={logout}>Sign out</Button>
      </div>
      <p className="mt-3 text-muted">Signed in as {user?.name || user?.email} ({user?.email}).</p>
      <h2 className="mt-10 text-2xl font-extrabold">My shipments</h2>
      <div className="mt-4 space-y-6">
        {!isCustomer && (
          <EmptyState title="Admin accounts have no shipments">The admin area arrives in a later module.</EmptyState>
        )}
        {isCustomer && q.isLoading && <Loading label="Loading your shipments…" />}
        {isCustomer && q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {q.data?.length === 0 && (
          <EmptyState title="No shipments yet">
            <Link className="text-link underline" to={ROUTES.quote}>Get a quote</Link> to book your first one.
          </EmptyState>
        )}
        {q.data?.map((s) => <ShipmentCard key={s.tracking_no} s={s} headingLevel={3} />)}
      </div>
    </div>
  )
}

export default function MyAccount() {
  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <DemoBanner />
      <ProtectedRoute>
        <Account />
      </ProtectedRoute>
    </>
  )
}
