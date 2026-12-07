import { ApiError, request } from './client'
import type * as T from './types'

const auth = (t: string) => ({ Authorization: `Bearer ${t}` })
const send = (method: string, t: string, body: object) => ({
  method,
  headers: { ...auth(t), 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})
const get = (t: string): RequestInit => ({ headers: auth(t) })
const del = (t: string): RequestInit => ({ method: 'DELETE', headers: auth(t) })

/** Admin API. Every call needs the admin's bearer token; the server answers 401 / 403 otherwise. */
export const adminApi = {
  summary: (t: string) => request<T.AdminSummary>('/admin/summary', get(t)),
  submissions: (t: string, type: T.SubmissionType, page: number) =>
    request<T.SubmissionPage>(`/admin/submissions?type=${type}&page=${page}`, get(t)),
  setStatus: (t: string, type: T.SubmissionType, id: number, status: T.SubmissionStatus) =>
    request<T.Submission>(`/admin/submissions/${type}/${id}`, send('PATCH', t, { status })),
  /** CSV needs the Authorization header, so it is fetched and saved as a blob rather than linked. */
  exportCsv: async (t: string, type: T.SubmissionType): Promise<Blob> => {
    const res = await fetch(`/api/v1/admin/submissions/export?type=${type}`, get(t)).catch(() => {
      throw new ApiError(0, 'network_error', 'Could not reach the server. Please try again.')
    })
    if (!res.ok) throw new ApiError(res.status, 'http_error', 'Export failed')
    return res.blob()
  },
  authors: (t: string) => request<T.AdminAuthor[]>('/admin/authors', get(t)),
  posts: (t: string) => request<T.AdminPost[]>('/admin/blog', get(t)),
  post: (t: string, id: number) => request<T.AdminPost>(`/admin/blog/${id}`, get(t)),
  createPost: (t: string, b: object) => request<T.AdminPost>('/admin/blog', send('POST', t, b)),
  updatePost: (t: string, id: number, b: object) => request<T.AdminPost>(`/admin/blog/${id}`, send('PUT', t, b)),
  deletePost: (t: string, id: number) => request<null>(`/admin/blog/${id}`, del(t)),
  jobs: (t: string) => request<T.AdminJob[]>('/admin/jobs', get(t)),
  job: (t: string, id: number) => request<T.AdminJob>(`/admin/jobs/${id}`, get(t)),
  createJob: (t: string, b: object) => request<T.AdminJob>('/admin/jobs', send('POST', t, b)),
  updateJob: (t: string, id: number, b: object) => request<T.AdminJob>(`/admin/jobs/${id}`, send('PUT', t, b)),
  deleteJob: (t: string, id: number) => request<null>(`/admin/jobs/${id}`, del(t)),
}
