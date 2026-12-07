import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import type { AdminPost } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { EmptyState, ErrorState, Loading } from '../../components/ui'
import { useAuth } from '../../lib/authContext'
import { fmtDate } from '../../lib/format'

export default function BlogList() {
  const { token } = useAuth()
  const qc = useQueryClient()
  const q = useQuery({ queryKey: ['admin', 'posts'], queryFn: () => adminApi.posts(token!), retry: false })
  const [target, setTarget] = useState<AdminPost | null>(null)
  const del = useMutation({
    mutationFn: (p: AdminPost) => adminApi.deletePost(token!, p.id),
    onSuccess: () => {
      setTarget(null)
      qc.invalidateQueries({ queryKey: ['admin'] })
      qc.invalidateQueries({ queryKey: ['blog'] })
    },
  })
  const cta = 'inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-on-brand hover:brightness-110'
  return (
    <>
      <AdminTitle>Blog</AdminTitle>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Blog posts</h1>
        <Link to="/admin/blog/new" className={cta}>New post</Link>
      </div>
      <div className="mt-6" aria-live="polite">
        {q.isLoading && <Loading label="Loading posts…" />}
        {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {q.data?.length === 0 && <EmptyState title="No posts yet">Create the first one.</EmptyState>}
      </div>
      {q.data && q.data.length > 0 && (
        <div className="relative overflow-x-auto rounded-xl2 border border-line-soft">
          <table className="w-full min-w-[40rem] text-left">
            <caption className="sr-only">Blog posts, newest first</caption>
            <thead className="bg-surface-2"><tr>{['Title', 'Category', 'Status', 'Date', 'Actions'].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-line-soft">
              {q.data.map((p) => (
                <tr key={p.id}>
                  <th scope="row" className="px-4 py-3 font-semibold">{p.title}</th>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3">{p.status === 'published' ? 'Published' : 'Draft'}</td>
                  <td className="px-4 py-3">{fmtDate(p.published_at)}</td>
                  <td className="px-4 py-3">
                    <span className="flex gap-4">
                      <Link className="text-link underline" to={`/admin/blog/${p.id}`}>Edit<span className="sr-only"> {p.title}</span></Link>
                      <button type="button" className="text-danger underline" onClick={() => setTarget(p)}>Delete<span className="sr-only"> {p.title}</span></button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {target && (
        <ConfirmDialog
          title="Delete this post?"
          body={`“${target.title}” will be permanently deleted. This cannot be undone.`}
          confirmLabel="Delete post"
          busy={del.isPending}
          onCancel={() => setTarget(null)}
          onConfirm={() => del.mutate(target)}
        />
      )}
      {del.isError && <p role="alert" className="mt-4 font-semibold text-danger">Could not delete the post. Please try again.</p>}
    </>
  )
}
