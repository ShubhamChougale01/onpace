/** Stateful in-memory stand-in for the admin API. Enforces bearer tokens like the real server. */
export const TOKENS = { admin: 'tok-admin', customer: 'tok-customer' } as const
export const USERS = {
  [TOKENS.admin]: { id: 1, email: 'admin@onpace.example', name: 'Admin', role: 'admin' },
  [TOKENS.customer]: { id: 2, email: 'demo@onpace.example', name: 'Demo Customer', role: 'customer' },
}
const PASSWORDS: Record<string, { token: string; password: string }> = {
  'admin@onpace.example': { token: TOKENS.admin, password: 'admin-pass' },
  'demo@onpace.example': { token: TOKENS.customer, password: 'demo-pass-123' },
}

type Row = Record<string, string | number | boolean | null>
export const db = {
  quote: [] as Row[], contact: [] as Row[], feedback: [] as Row[], freight: [] as Row[],
  posts: [] as Row[], jobs: [] as Row[], calls: [] as { method: string; url: string; body?: unknown; auth: string | null }[],
  nextId: 100,
}
const AUTHORS = [{ id: 1, name: 'onpace Team' }, { id: 2, name: 'Priya Nair' }]

export function reset() {
  db.calls = []
  db.nextId = 100
  const at = (n: number) => `2026-12-0${n}T10:00:00`
  db.quote = [
    { id: 3, name: 'Grace Hopper', email: 'grace@example.com', moving_from: 'Oakville', moving_to: 'Ottawa', message: 'Need a van\nTomorrow', source_page: '/rush-delivery-service/', referrer: '', status: 'new', created_at: at(3) },
    { id: 2, name: 'Alan Turing', email: 'alan@example.com', moving_from: 'Toronto', moving_to: 'Kingston', message: '', source_page: '/', referrer: '', status: 'read', created_at: at(2) },
    { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', moving_from: 'Hamilton', moving_to: 'London', message: '', source_page: '/', referrer: '', status: 'done', created_at: at(1) },
  ]
  db.contact = [{ id: 1, first_name: 'Linus', last_name: 'P', email: 'l@example.com', phone: '905-555-0100', organization: '', request: 'Call me', status: 'new', created_at: at(4) }]
  db.feedback = []
  db.freight = []
  db.posts = [
    { id: 1, slug: 'same-day-vs-rush', title: 'Same-Day vs. Rush', excerpt: 'x', body: 'Body one', category: 'Delivery', author_id: 1, author_name: 'onpace Team', published_at: '2026-11-27', cover_alt: '', status: 'published' },
    { id: 2, slug: 'peak-season-draft', title: 'Peak Season Draft', excerpt: 'x', body: 'Draft body', category: 'Logistics', author_id: 2, author_name: 'Priya Nair', published_at: '2026-12-01', cover_alt: '', status: 'draft' },
  ]
  db.jobs = [
    { id: 1, title: 'Dispatcher', location: 'Mississauga, ON', type: 'Full-time', description: 'Dispatch.', apply_email: 'careers@onpace.example', is_open: true },
    { id: 2, title: 'Warehouse Associate', location: 'Cambridge, ON', type: 'Part-time', description: 'Pick.', apply_email: 'careers@onpace.example', is_open: false },
  ]
}
reset()

const res = (status: number, body: unknown) =>
  Promise.resolve({
    ok: status < 400, status, statusText: '',
    json: () => (status === 204 ? Promise.reject(new Error('no body')) : Promise.resolve(body)),
    blob: () => Promise.resolve(new Blob([String(body)], { type: 'text/csv' })),
  } as Response)
const err = (status: number, code: string, message: string, fields: Record<string, string> = {}) =>
  res(status, { error: { code, message, fields } })

export function adminFetch(rawUrl: string, init: RequestInit = {}): Promise<Response> {
  const url = new URL(rawUrl, 'http://x')
  const path = url.pathname.replace('/api/v1', '')
  const method = (init.method ?? 'GET').toUpperCase()
  const auth = new Headers(init.headers).get('Authorization')
  const body = init.body ? JSON.parse(String(init.body)) : undefined
  db.calls.push({ method, url: path + url.search, body, auth })

  if (path === '/auth/login') {
    const u = PASSWORDS[body.email]
    return u && u.password === body.password ? res(200, { access_token: u.token }) : err(401, 'unauthorized', 'Invalid email or password')
  }
  const user = auth?.startsWith('Bearer ') ? USERS[auth.slice(7) as keyof typeof USERS] : undefined
  if (path === '/auth/me') return user ? res(200, user) : err(401, 'unauthorized', 'Not authenticated')
  if (path === '/site') return Promise.reject(new Error('offline'))
  if (!path.startsWith('/admin')) return Promise.reject(new Error('offline'))
  if (!user) return err(401, 'unauthorized', 'Not authenticated')
  if (user.role !== 'admin') return err(403, 'forbidden', 'You do not have access to this resource')

  if (path === '/admin/summary') {
    const c = (rows: Row[]) => ({ total: rows.length, new: rows.filter((r) => r.status === 'new').length })
    return res(200, {
      submissions: { quote: c(db.quote), contact: c(db.contact), feedback: c(db.feedback), freight: c(db.freight) },
      posts: { published: db.posts.filter((p) => p.status === 'published').length, draft: db.posts.filter((p) => p.status === 'draft').length },
      jobs: { open: db.jobs.filter((j) => j.is_open).length, closed: db.jobs.filter((j) => !j.is_open).length },
    })
  }
  if (path === '/admin/submissions/export') return res(200, 'id,name\n3,Grace Hopper\n')
  if (path === '/admin/submissions') {
    const type = (url.searchParams.get('type') ?? 'quote') as 'quote'
    const page = Number(url.searchParams.get('page') ?? 1)
    const size = 2
    const rows = db[type]
    return res(200, { type, items: rows.slice((page - 1) * size, page * size), page, page_size: size, total: rows.length })
  }
  let m = path.match(/^\/admin\/submissions\/(\w+)\/(\d+)$/)
  if (m && method === 'PATCH') {
    const row = db[m[1] as 'quote'].find((r) => r.id === Number(m![2]))
    if (!row) return err(404, 'not_found', 'Submission not found')
    row.status = body.status
    return res(200, row)
  }
  if (path === '/admin/authors') return res(200, AUTHORS)
  if (path === '/admin/blog' && method === 'GET') return res(200, db.posts)
  if (path === '/admin/blog' && method === 'POST') {
    if (db.posts.some((p) => p.slug === body.slug)) return err(409, 'conflict', 'That slug is already used', { slug: 'That slug is already used by another post' })
    const post = { ...body, id: db.nextId++, author_name: AUTHORS.find((a) => a.id === body.author_id)?.name }
    db.posts.unshift(post)
    return res(201, post)
  }
  m = path.match(/^\/admin\/blog\/(\d+)$/)
  if (m) {
    const i = db.posts.findIndex((p) => p.id === Number(m![1]))
    if (i < 0) return err(404, 'not_found', 'Post not found')
    if (method === 'GET') return res(200, db.posts[i])
    if (method === 'DELETE') { db.posts.splice(i, 1); return res(204, null) }
    if (method === 'PUT') {
      if (db.posts.some((p, j) => j !== i && p.slug === body.slug)) return err(409, 'conflict', 'That slug is already used', { slug: 'That slug is already used by another post' })
      db.posts[i] = { ...db.posts[i], ...body }
      return res(200, db.posts[i])
    }
  }
  if (path === '/admin/jobs' && method === 'GET') return res(200, db.jobs)
  if (path === '/admin/jobs' && method === 'POST') {
    const job = { ...body, id: db.nextId++ }
    db.jobs.unshift(job)
    return res(201, job)
  }
  m = path.match(/^\/admin\/jobs\/(\d+)$/)
  if (m) {
    const i = db.jobs.findIndex((j) => j.id === Number(m![1]))
    if (i < 0) return err(404, 'not_found', 'Job not found')
    if (method === 'GET') return res(200, db.jobs[i])
    if (method === 'DELETE') { db.jobs.splice(i, 1); return res(204, null) }
    if (method === 'PUT') { db.jobs[i] = { ...db.jobs[i], ...body }; return res(200, db.jobs[i]) }
  }
  return err(404, 'not_found', 'not found')
}
