import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../lib/authContext'
import { ROUTES } from '../../lib/routes'
import { Loading } from '../ui'

/** Renders children for a signed-in user (optionally of `role`); otherwise sends them to the login page and back. */
export function ProtectedRoute({ children, role }: { children: ReactNode; role?: 'admin' | 'customer' }) {
  const { token, user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Loading label="Checking your session…" />
  if (!token || !user) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  if (role && user.role !== role) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  return <>{children}</>
}
