import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ApiError } from '../../api'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { Button, Input } from '../../components/ui'
import { useAuth } from '../../lib/authContext'

export default function AdminLogin() {
  const { user, login, logout } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/admin'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  if (user?.role === 'admin') return <Navigate to={from} replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (pending) return
    const next = { email: email.trim() ? undefined : 'Email is required', password: password ? undefined : 'Password is required' }
    setErrors(next)
    setFormError('')
    if (next.email || next.password) return
    setPending(true)
    try {
      const u = await login(email.trim(), password)
      if (u.role !== 'admin') {
        logout()
        setFormError('That account does not have admin access.')
        setPending(false)
        return
      }
      navigate(from, { replace: true })
    } catch (err) {
      setFormError(
        err instanceof ApiError && err.status === 401 ? 'Invalid email or password.'
        : err instanceof ApiError && (err.status === 429 || err.status === 0) ? err.message
        : 'Something went wrong. Please try again.',
      )
      setPending(false)
    }
  }

  return (
    <main id="main" className="mx-auto max-w-md px-6 py-20">
      <AdminTitle>Admin sign in</AdminTitle>
      <h1 className="text-[length:var(--text-3xl)] font-extrabold">Admin sign in</h1>
      <p className="mt-3 text-muted">For onpace staff. Demo admin credentials are in <code>.env.example</code>.</p>
      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-2">
        <Input label="Email" required type="email" autoComplete="username" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" required type="password" autoComplete="current-password" value={password} error={errors.password} onChange={(e) => setPassword(e.target.value)} />
        <div aria-live="polite" className="min-h-6 text-sm font-semibold text-danger">{formError}</div>
        <Button type="submit" disabled={pending} aria-busy={pending}>{pending ? 'Signing in…' : 'Sign in'}</Button>
      </form>
    </main>
  )
}
