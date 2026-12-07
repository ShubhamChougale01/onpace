import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { contactSchema, feedbackSchema, fieldErrors, freightSchema, quoteSchema } from '../lib/formSchemas'
import { ROUTES } from '../lib/routes'
import { renderApp } from './utils'

const json = (status: number, body: unknown) =>
  Promise.resolve({ ok: status < 400, status, statusText: '', json: () => Promise.resolve(body) } as Response)

/** Routes POST /forms/* to `handler`; every other request (site content) fails like the offline default. */
function mockForms(handler: (body: Record<string, unknown>) => Promise<Response>) {
  const post = vi.fn((_url: string, init?: RequestInit) => handler(JSON.parse(String(init?.body))))
  globalThis.fetch = vi.fn((url: string, init?: RequestInit) =>
    String(url).includes('/forms/') ? post(String(url), init) : Promise.reject(new Error('offline')),
  ) as never
  return post
}

type Schema = { safeParse: (v: unknown) => { success: boolean; error?: unknown } }
const requiredFields = (schema: Schema) =>
  Object.keys(fieldErrors(schema.safeParse({}).error as Parameters<typeof fieldErrors>[0])).sort()

describe('client rules mirror the spec table', () => {
  test('required fields per form', () => {
    expect(requiredFields(quoteSchema)).toEqual(['email', 'moving_from', 'moving_to', 'name'])
    expect(requiredFields(contactSchema)).toEqual(['email', 'first_name', 'last_name', 'phone', 'request'])
    expect(requiredFields(feedbackSchema)).toEqual(['email', 'first_name', 'last_name', 'message', 'subject'])
    expect(requiredFields(freightSchema)).toEqual(['dropoff', 'email', 'name', 'phone', 'pickup', 'service', 'weight'])
  })

  test('email, phone and service values are checked', () => {
    const base = { first_name: 'A', last_name: 'B', email: 'a@b.co', phone: '905-555-0100', request: 'x', organization: '' }
    expect(contactSchema.safeParse(base).success).toBe(true)
    expect(contactSchema.safeParse({ ...base, email: 'nope' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...base, phone: 'abc' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...base, request: '   ' }).success).toBe(false)
    const f = { name: 'A', email: 'a@b.co', phone: '905-555-0100', pickup: 'x', dropoff: 'y', weight: '1', service: 'ltl' }
    expect(freightSchema.safeParse(f).success).toBe(true)
    expect(freightSchema.safeParse({ ...f, service: 'teleport' }).success).toBe(false)
  })
})

async function fillQuote(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Name/), 'Ada Lovelace')
  await user.type(screen.getByLabelText(/^Email/), 'ada@example.com')
  await user.type(screen.getByLabelText(/^Moving from/), 'Toronto')
  await user.type(screen.getByLabelText(/^Moving to/), 'Ottawa')
}

describe('QuoteForm', () => {
  test('invalid submit shows linked errors and an aria-live summary, and sends nothing', async () => {
    const post = mockForms(() => json(201, { id: 1 }))
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getByRole('button', { name: 'Request Quote' }))
    const name = screen.getByLabelText(/^Name/)
    expect(name).toHaveAttribute('aria-invalid', 'true')
    const described = name.getAttribute('aria-describedby')!.split(' ').map((id) => document.getElementById(id)?.textContent)
    expect(described.join(' ')).toContain('Name is required')
    const summary = screen.getByTestId('quote-summary')
    expect(summary).toHaveAttribute('aria-live', 'polite')
    expect(summary).toHaveTextContent('Please fix 4 problems')
    expect(post).not.toHaveBeenCalled()
  })

  test('valid submit posts page + referrer and redirects to Thank You', async () => {
    const post = mockForms(() => json(201, { id: 7 }))
    const user = userEvent.setup()
    renderApp('/same-day-delivery-services/')
    await fillQuote(user)
    await user.click(screen.getByRole('button', { name: 'Request Quote' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Thank You' })).toBeInTheDocument()
    expect(post).toHaveBeenCalledTimes(1)
    const [url, init] = post.mock.calls[0]
    expect(url).toBe('/api/v1/forms/quote')
    expect(init?.method).toBe('POST')
    expect(JSON.parse(String(init?.body))).toMatchObject({
      name: 'Ada Lovelace', email: 'ada@example.com', moving_from: 'Toronto', moving_to: 'Ottawa',
      source_page: '/same-day-delivery-services/', website: '',
    })
  })

  test('submit is disabled while pending', async () => {
    let release!: (r: Response) => void
    mockForms(() => new Promise<Response>((r) => { release = r }))
    const user = userEvent.setup()
    renderApp('/')
    await fillQuote(user)
    await user.click(screen.getByRole('button', { name: 'Request Quote' }))
    expect(await screen.findByRole('button', { name: 'Sending…' })).toBeDisabled()
    release(await json(201, { id: 1 }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Thank You' })).toBeInTheDocument()
  })

  test('server 422 fields land on the inputs and the user stays on the page', async () => {
    mockForms(() => json(422, { error: { code: 'validation_error', message: 'Invalid request', fields: { email: 'Enter a valid email address' } } }))
    const user = userEvent.setup()
    renderApp('/')
    await fillQuote(user)
    await user.click(screen.getByRole('button', { name: 'Request Quote' }))
    await waitFor(() => expect(screen.getByLabelText(/^Email/)).toHaveAttribute('aria-invalid', 'true'))
    expect(screen.getByTestId('quote-summary')).toHaveTextContent('Enter a valid email address')
    expect(screen.getByRole('button', { name: 'Request Quote' })).toBeEnabled()
    expect(screen.queryByRole('heading', { level: 1, name: 'Thank You' })).toBeNull()
  })

  test('rate-limit (429) is reported in the summary', async () => {
    mockForms(() => json(429, { error: { code: 'rate_limited', message: 'Too many submissions. Please wait a minute and try again.', fields: {} } }))
    const user = userEvent.setup()
    renderApp('/')
    await fillQuote(user)
    await user.click(screen.getByRole('button', { name: 'Request Quote' }))
    expect(await screen.findByText(/Too many submissions/)).toBeInTheDocument()
  })

  test('honeypot input is hidden from assistive tech and keyboard', () => {
    renderApp('/')
    const hp = document.querySelector('input[name="website"]')!
    expect(hp.closest('[aria-hidden="true"]')).not.toBeNull()
    expect(hp).toHaveAttribute('tabindex', '-1')
  })
})

describe('pages', () => {
  test('quote form sits on Home, hubs and service pages only where specified', () => {
    const withForm = [ROUTES.home, ROUTES.services, ROUTES.primary, ROUTES.need, ROUTES.industry, '/rush-delivery-service/', '/final-mile-delivery/', '/flower-delivery-toronto/']
    for (const p of withForm) {
      const { unmount } = renderApp(p)
      expect(screen.getAllByRole('button', { name: 'Request Quote' }), p).toHaveLength(1)
      unmount()
    }
    for (const p of [ROUTES.faqs, ROUTES.privacy, ROUTES.freight]) {
      const { unmount } = renderApp(p)
      expect(screen.queryByRole('button', { name: 'Request Quote' }), p).toBeNull()
      unmount()
    }
  })

  test('Home renders exactly one quote form', () => {
    renderApp('/')
    expect(screen.getAllByRole('button', { name: 'Request Quote' })).toHaveLength(1)
  })

  test('Contact page has contact form, quote anchor, feedback form and HR block', () => {
    renderApp(ROUTES.contact)
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send Feedback' })).toBeInTheDocument()
    expect(document.getElementById('quote')).not.toBeNull()
    expect(document.getElementById('feedback')).not.toBeNull()
    expect(screen.getByRole('heading', { name: /HR & recruitment/ })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  test('Contact form posts to /forms/contact and redirects', async () => {
    const post = mockForms(() => json(201, { id: 1 }))
    const user = userEvent.setup()
    renderApp(ROUTES.contact)
    const form = screen.getByRole('button', { name: 'Send Message' }).closest('form')!
    const q = (l: RegExp) => Array.from(form.querySelectorAll('label')).find((x) => l.test(x.textContent ?? ''))!.control as HTMLElement
    await user.type(q(/^First name/), 'Ada')
    await user.type(q(/^Last name/), 'Lovelace')
    await user.type(q(/^Email/), 'ada@example.com')
    await user.type(q(/^Phone/), '905-555-0100')
    await user.type(q(/^Request/), 'Call me')
    await user.click(screen.getByRole('button', { name: 'Send Message' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Thank You' })).toBeInTheDocument()
    expect(post.mock.calls[0][0]).toBe('/api/v1/forms/contact')
  })

  test('Freight page renders its form with a service select and validates on submit', async () => {
    const post = mockForms(() => json(201, { id: 1 }))
    const user = userEvent.setup()
    renderApp(ROUTES.freight)
    expect(screen.getByRole('combobox', { name: /^Service/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Request Freight Quote' }))
    expect(screen.getByTestId('freight-summary')).toHaveTextContent('Please fix 7 problems')
    expect(post).not.toHaveBeenCalled()
  })

  test('Thank You page shows the confirmation message', () => {
    renderApp(ROUTES.thankYou)
    expect(screen.getByRole('status')).toHaveTextContent(/contact you as soon as possible/)
  })
})
