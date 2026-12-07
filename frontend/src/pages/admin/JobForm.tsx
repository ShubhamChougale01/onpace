import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ApiError } from '../../api'
import { adminApi } from '../../api/admin'
import type { AdminJob } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { useAdminForm } from '../../components/admin/useAdminForm'
import { Button, ErrorState, Input, Loading, Textarea } from '../../components/ui'
import { useAuth } from '../../lib/authContext'
import { jobSchema } from '../../lib/adminSchemas'
import NotFound from '../NotFound'

function Form({ job }: { job?: AdminJob }) {
  const { token } = useAuth()
  const qc = useQueryClient()
  const navigate = useNavigate()
  const justCreated = !!(useLocation().state as { created?: boolean } | null)?.created
  const f = useAdminForm(
    jobSchema,
    {
      title: job?.title ?? '', location: job?.location ?? '', type: job?.type ?? 'Full-time',
      description: job?.description ?? '', apply_email: job?.apply_email ?? 'careers@onpace.example', is_open: job?.is_open ?? true,
    },
    async (data) => {
      const saved = job ? await adminApi.updateJob(token!, job.id, data) : await adminApi.createJob(token!, data)
      qc.invalidateQueries({ queryKey: ['admin'] })
      qc.invalidateQueries({ queryKey: ['jobs'] })
      if (!job) navigate(`/admin/jobs/${saved.id}`, { replace: true, state: { created: true } })
    },
    justCreated,
  )
  return (
    <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="max-w-2xl space-y-2">
      <Input label="Title" required {...f.field('title')} />
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="Location" required {...f.field('location')} />
        <Input label="Type" required hint="e.g. Full-time, Part-time, Contract" {...f.field('type')} />
      </div>
      <Textarea label="Description" required rows={6} {...f.field('description')} />
      <Input label="Apply email" required type="email" {...f.field('apply_email')} />
      <label className="flex min-h-11 items-center gap-3 font-semibold">
        <input type="checkbox" className="size-5" checked={f.values.is_open as boolean} onChange={(e) => f.setValue('is_open', e.target.checked)} />
        Open for applications
      </label>
      <div aria-live="polite" className="min-h-6 text-sm font-semibold">
        {f.formError && <span className="text-danger">{f.formError}</span>}
        {f.saved && <span className="text-brand">Job saved.</span>}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={f.pending} aria-busy={f.pending}>{f.pending ? 'Saving…' : 'Save job'}</Button>
        <Link to="/admin/jobs" className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold hover:bg-surface-2">Back to jobs</Link>
      </div>
    </form>
  )
}

export default function JobForm() {
  const { id } = useParams()
  const { token } = useAuth()
  const jobId = id ? Number(id) : undefined
  const q = useQuery({ queryKey: ['admin', 'job', jobId], queryFn: () => adminApi.job(token!, jobId!), enabled: jobId !== undefined, retry: false })
  if (id !== undefined && Number.isNaN(jobId)) return <NotFound />
  if (q.error instanceof ApiError && q.error.status === 404) return <NotFound />
  const heading = jobId === undefined ? 'New job' : 'Edit job'
  return (
    <>
      <AdminTitle>{heading}</AdminTitle>
      <h1 className="mb-6 text-[length:var(--text-3xl)] font-extrabold">{heading}</h1>
      {q.isLoading && <Loading />}
      {q.isError && <ErrorState error={q.error} />}
      {(jobId === undefined || q.data) && <Form key={q.data?.id ?? 'new'} job={q.data} />}
    </>
  )
}
