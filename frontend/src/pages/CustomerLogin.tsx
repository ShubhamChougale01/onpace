import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ApiError } from '../api'
import { DemoBanner } from '../components/auth/DemoBanner'
import { Breadcrumbs } from '../components/layout/Breadcrumbs'
import { Seo } from '../components/layout/Seo'
import { Button, Input } from '../components/ui'
import { useAuth } from '../lib/authContext'
import { pages, ROUTES } from '../lib/routes'

const page = pages.find((p) => p.path === ROUTES.login)!

/** Same wording for unknown email and wrong password, so the form never reveals which emails exist. */
function loginMessage(err: unknown): string {
  if (!(err instanceof ApiError)) return 'Something went wrong. Please try again.'
  if (err.status === 401) return 'Invalid email or password.'
  if (err.status === 429 || err.status === 0) return err.message
  return 'Something went wrong. Please try again.'
}

export default function CustomerLogin() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? ROUTES.account
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  if (user) return <Navigate to={from} replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (pending) return
    const next = {
      email: email.trim() ? undefined : 'Email is required',
      password: password ? undefined : 'Password is required',
    }
    setErrors(next)
    setFormError('')
    if (next.email || next.password) return
    setPending(true)
    try {
      await login(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setFormError(loginMessage(err))
      setPending(false)
    }
  }

  return (
    <>
      <Seo title={page.title} description={page.description} path={page.path} />
      <Breadcrumbs trail={[{ label: page.title }]} />
      <DemoBanner />
      <div className="mx-auto max-w-md px-6 py-12">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Customer Login</h1>
        <p className="mt-3 text-muted">Sign in to see your shipments.</p>
        <p className="mt-2 rounded-md bg-surface-2 p-3 text-sm">
          Demo account: <code>demo@onpace.example</code> / <code>demo-pass-123</code>
        </p>
        <form onSubmit={onSubmit} noValidate className="mt-6 space-y-2">
          <Input label="Email" required type="email" autoComplete="username" value={email} error={errors.email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Password" required type="password" autoComplete="current-password" value={password} error={errors.password} onChange={(e) => setPassword(e.target.value)} />
          <div aria-live="polite" className="min-h-6 text-sm font-semibold text-danger">{formError}</div>
          <Button type="submit" disabled={pending} aria-busy={pending}>{pending ? 'Signing in…' : 'Sign in'}</Button>
        </form>
      </div>
    </>
  )
}
