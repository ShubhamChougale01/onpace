import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { adminFetch, db, reset, TOKENS } from './adminMock'
import { renderApp } from './utils'

beforeEach(() => {
  reset()
  globalThis.fetch = vi.fn((u: string, i?: RequestInit) => adminFetch(String(u), i)) as never
})
const asAdmin = () => sessionStorage.setItem('onpace-token', TOKENS.admin)
const asCustomer = () => sessionStorage.setItem('onpace-token', TOKENS.customer)
const main = () => within(screen.getByRole('main'))
const robots = () => document.querySelector('meta[name="robots"]')?.getAttribute('content')
const calls = (method: string, prefix: string) => db.calls.filter((c) => c.method === method && c.url.startsWith(prefix))

describe('access control', () => {
  test('anonymous visitors are redirected to the admin login', async () => {
    renderApp('/admin/blog')
    expect(await screen.findByRole('heading', { level: 1, name: 'Admin sign in' })).toBeInTheDocument()
    expect(calls('GET', '/admin/blog')).toHaveLength(0)
  })

  test('a signed-in customer sees Access denied, never admin data', async () => {
    asCustomer()
    renderApp('/admin')
    expect(await screen.findByRole('heading', { level: 1, name: 'Access denied' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Admin' })).toBeNull()
    expect(db.calls.some((c) => c.url.startsWith('/admin/'))).toBe(false)
  })

  test('admin login: wrong password is generic, customer account is refused, admin lands on dashboard', async () => {
    const user = userEvent.setup()
    renderApp('/admin/login')
    const email = screen.getByLabelText(/^Email/)
    const pw = screen.getByLabelText(/^Password/)
    await user.type(email, 'admin@onpace.example')
    await user.type(pw, 'wrong')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('Invalid email or password.')).toBeInTheDocument()

    await user.clear(email); await user.clear(pw)
    await user.type(email, 'demo@onpace.example')
    await user.type(pw, 'demo-pass-123')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByText('That account does not have admin access.')).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBeNull()

    await user.clear(email); await user.clear(pw)
    await user.type(email, 'admin@onpace.example')
    await user.type(pw, 'admin-pass')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Dashboard' })).toBeInTheDocument()
  })

  test('every admin screen is noindex and sends the bearer token', async () => {
    asAdmin()
    for (const path of ['/admin', '/admin/submissions', '/admin/blog', '/admin/blog/new', '/admin/jobs', '/admin/jobs/new']) {
      const { unmount } = renderApp(path)
      await screen.findByRole('heading', { level: 1 })
      await waitFor(() => expect(robots(), path).toBe('noindex,nofollow'))
      unmount()
    }
    expect(db.calls.filter((c) => c.url.startsWith('/admin/')).every((c) => c.auth === `Bearer ${TOKENS.admin}`)).toBe(true)
  })

  test('sign out clears the session and returns to admin login', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin')
    await user.click(await screen.findByRole('button', { name: 'Sign out' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Admin sign in' })).toBeInTheDocument()
    expect(sessionStorage.getItem('onpace-token')).toBeNull()
  })
})

describe('dashboard', () => {
  test('shows new/total per submission type and content counts', async () => {
    asAdmin()
    renderApp('/admin')
    const quotes = (await screen.findByRole('link', { name: /Quote requests/ }))
    expect(quotes).toHaveTextContent('1 new')
    expect(quotes).toHaveTextContent('3 total')
    expect(quotes).toHaveAttribute('href', '/admin/submissions?type=quote')
    expect(main().getByRole('link', { name: /Blog posts/ })).toHaveTextContent('1 published · 1 draft')
    expect(main().getByRole('link', { name: /Jobs/ })).toHaveTextContent('1 open · 1 closed')
  })
})

describe('submissions', () => {
  test('lists quotes newest first, switches type, and paginates', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/submissions')
    const table = await screen.findByRole('table', { name: /Quotes submissions, newest first/ })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows).toHaveLength(2)
    expect(rows[0]).toHaveTextContent('Grace Hopper')
    expect(rows[0]).toHaveTextContent('Oakville → Ottawa')
    expect(screen.getByRole('link', { name: 'Quotes' })).toHaveAttribute('aria-current', 'true')

    await user.click(screen.getByRole('link', { name: 'Next' }))
    expect(await screen.findByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Contact' }))
    expect(await screen.findByText('Call me')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Feedback' }))
    expect(await screen.findByText('No submissions yet')).toBeInTheDocument()
  })

  test('detail drawer shows every field; changing status PATCHes and confirms; Escape closes and restores focus', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/submissions')
    const view = await screen.findByRole('button', { name: /View quote #3 from Grace Hopper/ })
    await user.click(view)
    const dialog = await screen.findByRole('dialog', { name: /Quote #3/ })
    expect(within(dialog).getByText('grace@example.com')).toBeInTheDocument()
    expect(within(dialog).getByText('/rush-delivery-service/')).toBeInTheDocument()
    expect(within(dialog).getByText(/Need a van/)).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Close details' })).toHaveFocus()

    await user.selectOptions(within(dialog).getByLabelText('Status'), 'read')
    await waitFor(() => expect(within(dialog).getByText('Status saved.')).toBeInTheDocument())
    expect(calls('PATCH', '/admin/submissions/quote/3')[0].body).toEqual({ status: 'read' })
    expect(db.quote[0].status).toBe('read')
    expect(within(screen.getByRole('table')).getAllByRole('row')[1]).toHaveTextContent('Read')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(view).toHaveFocus()
  })

  test('Export CSV downloads with the auth header', async () => {
    asAdmin()
    const create = vi.fn(() => 'blob:x')
    const revoke = vi.fn()
    Object.assign(URL, { createObjectURL: create, revokeObjectURL: revoke })
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const user = userEvent.setup()
    renderApp('/admin/submissions?type=contact')
    await user.click(await screen.findByRole('button', { name: /Export CSV/ }))
    await waitFor(() => expect(click).toHaveBeenCalled())
    const c = calls('GET', '/admin/submissions/export')[0]
    expect(c.url).toBe('/admin/submissions/export?type=contact')
    expect(c.auth).toBe(`Bearer ${TOKENS.admin}`)
    expect(create).toHaveBeenCalled()
    expect(revoke).toHaveBeenCalled()
    click.mockRestore()
  })
})

describe('blog', () => {
  test('list includes drafts; delete asks first, Cancel keeps it, confirm deletes', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/blog')
    const table = await screen.findByRole('table')
    expect(within(table).getByRole('rowheader', { name: 'Peak Season Draft' })).toBeInTheDocument()
    expect(within(table).getByText('Draft')).toBeInTheDocument()

    const del = within(table).getByRole('button', { name: /Delete Peak Season Draft/ })
    await user.click(del)
    const dlg = await screen.findByRole('alertdialog', { name: 'Delete this post?' })
    expect(within(dlg).getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await user.tab(); await user.tab() // focus trap cycles within the dialog
    expect(dlg).toContainElement(document.activeElement as HTMLElement)
    await user.click(within(dlg).getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('alertdialog')).toBeNull()
    expect(calls('DELETE', '/admin/blog')).toHaveLength(0)
    expect(del).toHaveFocus()

    await user.click(del)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).toBeNull()

    await user.click(del)
    await user.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Delete post' }))
    await waitFor(() => expect(screen.queryByRole('rowheader', { name: 'Peak Season Draft' })).toBeNull())
    expect(calls('DELETE', '/admin/blog/2')).toHaveLength(1)
  })

  test('new post: slug follows the title, empty submit shows errors, valid submit POSTs and publishes', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/blog/new')
    await screen.findByRole('heading', { level: 1, name: 'New post' })
    await screen.findByLabelText(/^Author/)
    await user.click(screen.getByRole('button', { name: 'Save draft' }))
    expect(screen.getByLabelText(/^Title/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/^Body/)).toHaveAttribute('aria-invalid', 'true')
    expect(calls('POST', '/admin/blog')).toHaveLength(0)

    await user.type(screen.getByLabelText(/^Title/), 'Holiday Delivery Cut-offs!')
    expect(screen.getByLabelText(/^Slug/)).toHaveValue('holiday-delivery-cut-offs')
    await user.type(screen.getByLabelText(/^Category/), 'Delivery')
    await user.selectOptions(screen.getByLabelText(/^Author/), 'Priya Nair')
    await user.type(screen.getByLabelText(/^Excerpt/), 'Plan ahead.')
    await user.type(screen.getByLabelText(/^Body/), '## Dates{enter}Order early.')
    await user.selectOptions(screen.getByLabelText(/^Status/), 'published')
    await user.click(screen.getByRole('button', { name: 'Save and publish' }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Edit post' })).toBeInTheDocument()
    expect(screen.getByText('Post saved.')).toBeInTheDocument() // confirmation survives the redirect
    const sent = calls('POST', '/admin/blog')[0].body as Record<string, unknown>
    expect(sent).toMatchObject({ slug: 'holiday-delivery-cut-offs', title: 'Holiday Delivery Cut-offs!', category: 'Delivery', author_id: 2, status: 'published' })
    expect(typeof sent.author_id).toBe('number')
    expect(db.posts[0].status).toBe('published')
  })

  test('duplicate slug (409) is shown on the slug field', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/blog/new')
    await screen.findByLabelText(/^Author/)
    await user.type(screen.getByLabelText(/^Title/), 'Same-Day vs. Rush')
    await user.clear(screen.getByLabelText(/^Slug/))
    await user.type(screen.getByLabelText(/^Slug/), 'same-day-vs-rush')
    await user.type(screen.getByLabelText(/^Category/), 'Delivery')
    await user.type(screen.getByLabelText(/^Excerpt/), 'x')
    await user.type(screen.getByLabelText(/^Body/), 'x')
    await user.click(screen.getByRole('button', { name: 'Save draft' }))
    const slug = screen.getByLabelText(/^Slug/)
    await waitFor(() => expect(slug).toHaveAttribute('aria-invalid', 'true'))
    expect(document.getElementById(slug.getAttribute('aria-describedby')!.split(' ').pop()!)).toHaveTextContent('already used')
    await waitFor(() => expect(slug).toHaveFocus())
  })

  test('edit loads the post, preview renders markdown, save PUTs, unknown id is 404', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/blog/1')
    expect(await screen.findByLabelText(/^Title/)).toHaveValue('Same-Day vs. Rush')
    await user.clear(screen.getByLabelText(/^Body/))
    await user.type(screen.getByLabelText(/^Body/), '## Hello{enter}{enter}Text')
    await user.click(screen.getByRole('button', { name: 'Preview' }))
    expect(within(screen.getByLabelText('Body preview')).getByRole('heading', { level: 2, name: 'Hello' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Edit' }))
    await user.click(screen.getByRole('button', { name: 'Save and publish' }))
    expect(await screen.findByText('Post saved.')).toBeInTheDocument()
    expect(calls('PUT', '/admin/blog/1')[0].body).toMatchObject({ title: 'Same-Day vs. Rush', slug: 'same-day-vs-rush', body: '## Hello\n\nText' })
  })

  test('unknown post id shows 404', async () => {
    asAdmin()
    renderApp('/admin/blog/9999')
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('jobs', () => {
  test('list shows open/closed; create validates, then POSTs', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/jobs')
    const table = await screen.findByRole('table')
    expect(within(table).getByText('Open')).toBeInTheDocument()
    expect(within(table).getByText('Closed')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'New job' }))
    await screen.findByRole('heading', { level: 1, name: 'New job' })
    await user.type(screen.getByLabelText(/^Apply email/), '{Control>}a{/Control}nope')
    await user.click(screen.getByRole('button', { name: 'Save job' }))
    expect(screen.getByLabelText(/^Title/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/^Apply email/)).toHaveAttribute('aria-invalid', 'true')
    expect(calls('POST', '/admin/jobs')).toHaveLength(0)

    await user.type(screen.getByLabelText(/^Title/), 'Courier')
    await user.type(screen.getByLabelText(/^Location/), 'Oakville, ON')
    await user.type(screen.getByLabelText(/^Description/), 'Drive.')
    await user.clear(screen.getByLabelText(/^Apply email/))
    await user.type(screen.getByLabelText(/^Apply email/), 'careers@onpace.example')
    await user.click(screen.getByRole('button', { name: 'Save job' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Edit job' })).toBeInTheDocument()
    expect(screen.getByText('Job saved.')).toBeInTheDocument()
    expect(calls('POST', '/admin/jobs')[0].body).toMatchObject({ title: 'Courier', location: 'Oakville, ON', is_open: true })
  })

  test('open/closed toggle is saved with PUT', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/jobs/2')
    const box = await screen.findByRole('checkbox', { name: 'Open for applications' })
    expect(box).not.toBeChecked()
    await user.click(box)
    await user.click(screen.getByRole('button', { name: 'Save job' }))
    expect(await screen.findByText('Job saved.')).toBeInTheDocument()
    expect(calls('PUT', '/admin/jobs/2')[0].body).toMatchObject({ is_open: true })
    expect(db.jobs.find((j) => j.id === 2)?.is_open).toBe(true)
  })

  test('delete needs confirmation', async () => {
    asAdmin()
    const user = userEvent.setup()
    renderApp('/admin/jobs')
    await user.click(await screen.findByRole('button', { name: /Delete Dispatcher/ }))
    const dlg = await screen.findByRole('alertdialog', { name: 'Delete this job?' })
    expect(calls('DELETE', '/admin/jobs')).toHaveLength(0)
    await user.click(within(dlg).getByRole('button', { name: 'Delete job' }))
    await waitFor(() => expect(screen.queryByRole('rowheader', { name: 'Dispatcher' })).toBeNull())
    expect(calls('DELETE', '/admin/jobs/1')).toHaveLength(1)
  })
})
