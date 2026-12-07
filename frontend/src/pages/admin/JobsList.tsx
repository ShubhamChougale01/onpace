import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import type { AdminJob } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { EmptyState, ErrorState, Loading } from '../../components/ui'
import { useAuth } from '../../lib/authContext'

export default function JobsList() {
  const { token } = useAuth()
  const qc = useQueryClient()
  const q = useQuery({ queryKey: ['admin', 'jobs'], queryFn: () => adminApi.jobs(token!), retry: false })
  const [target, setTarget] = useState<AdminJob | null>(null)
  const del = useMutation({
    mutationFn: (j: AdminJob) => adminApi.deleteJob(token!, j.id),
    onSuccess: () => {
      setTarget(null)
      qc.invalidateQueries({ queryKey: ['admin'] })
      qc.invalidateQueries({ queryKey: ['jobs'] })
    },
  })
  return (
    <>
      <AdminTitle>Jobs</AdminTitle>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Jobs</h1>
        <Link to="/admin/jobs/new" className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-on-brand hover:brightness-110">New job</Link>
      </div>
      <div className="mt-6" aria-live="polite">
        {q.isLoading && <Loading label="Loading jobs…" />}
        {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {q.data?.length === 0 && <EmptyState title="No jobs yet">Add a job to show it on the Current Opportunities page.</EmptyState>}
      </div>
      {q.data && q.data.length > 0 && (
        <div className="relative overflow-x-auto rounded-xl2 border border-line-soft">
          <table className="w-full min-w-[40rem] text-left">
            <caption className="sr-only">Jobs</caption>
            <thead className="bg-surface-2"><tr>{['Position', 'Location', 'Type', 'Status', 'Actions'].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line-soft">
              {q.data.map((j) => (
                <tr key={j.id}>
                  <th scope="row" className="px-4 py-3 font-semibold">{j.title}</th>
                  <td className="px-4 py-3">{j.location}</td>
                  <td className="px-4 py-3">{j.type}</td>
                  <td className="px-4 py-3">{j.is_open ? 'Open' : 'Closed'}</td>
                  <td className="px-4 py-3">
                    <span className="flex gap-4">
                      <Link className="text-link underline" to={`/admin/jobs/${j.id}`}>Edit<span className="sr-only"> {j.title}</span></Link>
                      <button type="button" className="text-danger underline" onClick={() => setTarget(j)}>Delete<span className="sr-only"> {j.title}</span></button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {target && (
        <ConfirmDialog title="Delete this job?" body={`“${target.title}” (${target.location}) will be permanently deleted.`} confirmLabel="Delete job"
          busy={del.isPending} onCancel={() => setTarget(null)} onConfirm={() => del.mutate(target)} />
      )}
      {del.isError && <p role="alert" className="mt-4 font-semibold text-danger">Could not delete the job. Please try again.</p>}
    </>
  )
}
