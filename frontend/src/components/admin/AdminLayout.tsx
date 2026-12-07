import { Helmet } from 'react-helmet-async'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../lib/authContext'
import { Button } from '../ui'

/** Per-page title + `noindex` for every admin screen. */
export function AdminTitle({ children }: { children: string }) {
  return (
    <Helmet>
      <title>{`${children} | onpace admin`}</title>
      <meta name="robots" content="noindex,nofollow" />
    </Helmet>
  )
}

const nav = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/submissions', label: 'Submissions' },
  { to: '/admin/blog', label: 'Blog' },
  { to: '/admin/jobs', label: 'Jobs' },
]

export function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const link = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-11 items-center rounded-full px-4 font-semibold ${isActive ? 'bg-brand text-on-brand' : 'hover:bg-surface-2'}`
  return (
    <div className="min-h-screen bg-bg">
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-surface focus:p-3 focus:font-semibold">Skip to main content</a>
      <header className="border-b border-line-soft bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <p className="font-display text-lg font-extrabold">onpace <span className="text-muted">admin</span></p>
          <nav aria-label="Admin" className="flex flex-wrap gap-1">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={link}>{n.label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted">{user?.email}</span>
            <Button variant="ghost" onClick={() => { logout(); navigate('/admin/login') }}>Sign out</Button>
          </div>
        </div>
      </header>
      <main id="admin-main" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-8 outline-none">
        <Outlet />
      </main>
    </div>
  )
}
