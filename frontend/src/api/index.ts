import { request } from './client'
import type * as T from './types'

const qs = (p: Record<string, string | number | undefined>) => {
  const s = new URLSearchParams()
  for (const [k, v] of Object.entries(p)) if (v !== undefined && v !== '') s.set(k, String(v))
  const out = s.toString()
  return out ? `?${out}` : ''
}

const bearer = (token: string): RequestInit => ({ headers: { Authorization: `Bearer ${token}` } })

export const api = {
  site: () => request<T.Site>('/site'),
  serviceGroups: () => request<T.ServiceGroup[]>('/service-groups'),
  services: (group?: string) => request<T.ServiceSummary[]>(`/services${qs({ group })}`),
  service: (slug: string) => request<T.Service>(`/services/${slug}`),
  industries: () => request<T.Industry[]>('/industries'),
  faqs: (scope?: string) => request<T.Faq[]>(`/faqs${qs({ scope })}`),
  policy: (slug: string) => request<T.Policy>(`/policies/${slug}`),
  blog: (p: { category?: string; page?: number; page_size?: number } = {}) => request<T.PostPage>(`/blog${qs(p)}`),
  post: (slug: string) => request<T.Post>(`/blog/${slug}`),
  submitForm: (kind: string, body: object) =>
    request<{ id: number }>(`/forms/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  login: (email: string, password: string) =>
    request<{ access_token: string }>('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }),
  me: (token: string) => request<T.AuthUser>('/auth/me', bearer(token)),
  myShipments: (token: string) => request<T.Shipment[]>('/me/shipments', bearer(token)),
  tracking: (no: string) => request<T.Shipment>(`/tracking/${encodeURIComponent(no.trim())}`),
  jobs: () => request<T.Jobs>('/jobs'),
}
export { ApiError } from './client'
