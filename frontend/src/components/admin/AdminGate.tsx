import type { ReactNode } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../lib/authContext'
import { Button, Loading } from '../ui'
import { AdminTitle } from './AdminLayout'

/** Admin-only wrapper: anonymous → /admin/login, signed in but not admin → access denied (never the admin UI). */
export function AdminGate({ children }: { children: ReactNode }) {
  const { token, user, loading, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  if (loading) return <Loading label="Checking your session…" />
  if (!token || !user) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  if (user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <AdminTitle>Access denied</AdminTitle>
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Access denied</h1>
        <p className="mt-4 text-muted">{user.email} is not an administrator account.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-on-brand">Back to the site</Link>
          <Button variant="ghost" onClick={() => { logout(); navigate('/admin/login') }}>Sign out</Button>
        </div>
      </div>
    )
  }
  return <>{children}</>
}
