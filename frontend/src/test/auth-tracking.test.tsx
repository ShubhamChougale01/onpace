import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ROUTES } from '../lib/routes'
import { renderApp } from './utils'

const res = (status: number, body: unknown) =>
  Promise.resolve({ ok: status < 400, status, statusText: '', json: () => Promise.resolve(body) } as Response)
const err = (status: number, code: string, message: string) => res(status, { error: { code, message, fields: {} } })

const USER = { id: 2, email: 'demo@onpace.example', name: 'Demo Customer', role: 'customer' }
const SHIPMENT = {
  tracking_no: 'ONB-100001', status: 'in_transit', origin: 'Oakville, ON', destination: 'Ottawa, ON', eta: '2026-12-09',
  events: [
    { status: 'created', location: 'Oakville, ON', note: 'Shipment created', occurred_at: '2026-12-06T09:15:00' },
    { status: 'in_transit', location: 'Kingston, ON', note: 'Departed regional hub', occurred_at: '2026-12-07T08:05:00' },
  ],
}

/** Calls other than the header's site-content fetch. */
const apiCalls = (f: ReturnType<typeof vi.fn>) => f.mock.calls.filter(([u]) => !String(u).endsWith('/site'))

type Handler = (url: string, init?: RequestInit) => Promise<Response> | undefined
/** Route fetches by URL; anything unhandled fails like the offline default. */
function mockApi(...handlers: Handler[]) {
  const fn = vi.fn((url: string, init?: RequestInit) => {
    for (const h of handlers) {
      const r = h(String(url), init)
      if (r) return r
    }
    return Promise.reject(new Error('offline'))
  })
  globalThis.fetch = fn as never
  return fn
}
const loginOk: Handler = (u) => (u.endsWith('/auth/login') ? res(200, { access_token: 'tok-123' }) : undefined)
const meOk: Handler = (u, i) =>
  u.endsWith('/auth/me') ? (new Headers(i?.headers).get('Authorization') === 'Bearer tok-123' ? res(200, USER) : err(401, 'unauthorized', 'Not authenticated')) : undefined
const shipmentsOk: Handler = (u) => (u.endsWith('/me/shipments') ? res(200, [SHIPMENT]) : undefined)

async function signIn(user: ReturnType<typeof userEvent.setup>, password = 'demo-pass-123') {
  await user.type(screen.getByLabelText(/^Email/), 'demo@onpace.example')
  await user.type(screen.getByLabelText(/^Password/), password)
  await user.click(screen.getByRole('button', { name: 'Sign in' }))
}

describe('login', () => {
  test('shows demo banner and rejects empty fields without calling the API', async () => {
    const f = mockApi()
    const user = userEvent.setup()
    renderApp(ROUTES.login)
    expect(screen.getByLabelText('Demo notice')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(screen.getByLabelText(/^Email/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('aria-invalid', 'true')
    expect(apiCalls(f)).toHaveLength(0)
  })

  test('success stores the token in sessionStorage and lands on My Account with shipments', async () => {
    mockApi(loginOk, meOk, shipmentsOk)
    const user = userEvent.setup()
    renderApp(ROUTES.login)
    await signIn(user)
    expect(await screen.findByRole('heading', { level: 1, name: 'My Account' })).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBe('tok-123')
    expect(await screen.findByRole('heading', { name: 'ONB-100001' })).toBeInTheDocument()
  })

  test('failure shows one generic message and stores no token', async () => {
    mockApi((u) => (u.endsWith('/auth/login') ? err(401, 'unauthorized', 'Invalid email or password') : undefined))
    const user = userEvent.setup()
    renderApp(ROUTES.login)
    await signIn(user, 'wrong')
    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBeNull()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled()
  })

  test('rate limit message is passed through', async () => {
    mockApi((u) => (u.endsWith('/auth/login') ? err(429, 'rate_limited', 'Too many sign-in attempts. Please wait a minute and try again.') : undefined))
    const user = userEvent.setup()
    renderApp(ROUTES.login)
    await signIn(user)
    expect(await screen.findByText(/Too many sign-in attempts/)).toBeInTheDocument()
  })
})

describe('protected route', () => {
  test('anonymous visitors are redirected from My Account to the login page', () => {
    renderApp(ROUTES.account)
    expect(screen.getByRole('heading', { level: 1, name: 'Customer Login' })).toBeInTheDocument()
  })

  test('login returns the user to the page they came from', async () => {
    mockApi(loginOk, meOk, shipmentsOk)
    const user = userEvent.setup()
    renderApp(ROUTES.account)
    await signIn(user)
    expect(await screen.findByRole('heading', { level: 1, name: 'My Account' })).toBeInTheDocument()
  })

  test('a stored token restores the session on reload', async () => {
    sessionStorage.setItem('onpace-token', 'tok-123')
    mockApi(meOk, shipmentsOk)
    renderApp(ROUTES.account)
    expect(await screen.findByRole('heading', { level: 1, name: 'My Account' })).toBeInTheDocument()
    expect(screen.getByText(/demo@onpace.example/)).toBeInTheDocument()
  })

  test('an expired stored token is cleared and the user is sent to login', async () => {
    sessionStorage.setItem('onpace-token', 'expired')
    mockApi(meOk)
    renderApp(ROUTES.account)
    expect(await screen.findByRole('heading', { level: 1, name: 'Customer Login' })).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBeNull()
  })

  test('sign out clears the token and returns to login', async () => {
    sessionStorage.setItem('onpace-token', 'tok-123')
    mockApi(meOk, shipmentsOk)
    const user = userEvent.setup()
    renderApp(ROUTES.account)
    await user.click(await screen.findByRole('button', { name: 'Sign out' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Customer Login' })).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBeNull()
  })

  test('admin sees an explanatory empty state, not a failed shipments call', async () => {
    sessionStorage.setItem('onpace-token', 'tok-123')
    const f = mockApi((u) => (u.endsWith('/auth/me') ? res(200, { ...USER, role: 'admin' }) : undefined))
    renderApp(ROUTES.account)
    expect(await screen.findByText('Admin accounts have no shipments')).toBeInTheDocument()
    expect(f.mock.calls.some(([u]) => String(u).endsWith('/me/shipments'))).toBe(false)
  })
})

describe('tracking', () => {
  const found: Handler = (u) => (u.endsWith('/tracking/ONB-100001') ? res(200, SHIPMENT) : undefined)
  const missing: Handler = (u) => (u.includes('/tracking/') ? err(404, 'not_found', 'Shipment not found') : undefined)

  test('lookup renders an ordered timeline with text labels', async () => {
    mockApi(found)
    const user = userEvent.setup()
    renderApp(ROUTES.track)
    expect(screen.getByLabelText('Demo notice')).toBeInTheDocument()
    await user.type(screen.getByLabelText(/^Tracking number/), 'ONB-100001')
    await user.click(screen.getByRole('button', { name: 'Track' }))
    const list = await screen.findByRole('list', { name: 'Shipment history' })
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('Shipment created')
    expect(items[1]).toHaveTextContent('In transit')
    expect(items[1]).toHaveAttribute('aria-current', 'step')
  })

  test('the number can come from the URL', async () => {
    mockApi(found)
    renderApp(`${ROUTES.track}?no=ONB-100001`)
    expect(await screen.findByRole('heading', { name: 'ONB-100001' })).toBeInTheDocument()
  })

  test('unknown number gives a friendly not-found state', async () => {
    mockApi(missing)
    const user = userEvent.setup()
    renderApp(ROUTES.track)
    await user.type(screen.getByLabelText(/^Tracking number/), 'ONB-000000')
    await user.click(screen.getByRole('button', { name: 'Track' }))
    expect(await screen.findByText("We couldn't find that tracking number")).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
  })

  test('empty submit asks for a number and makes no request', async () => {
    const f = mockApi()
    const user = userEvent.setup()
    renderApp(ROUTES.track)
    await user.click(screen.getByRole('button', { name: 'Track' }))
    await waitFor(() => expect(screen.getByLabelText(/^Tracking number/)).toHaveAttribute('aria-invalid', 'true'))
    expect(apiCalls(f)).toHaveLength(0)
  })
})
