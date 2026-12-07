import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import type { SubmissionType } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { ErrorState, Loading } from '../../components/ui'
import { useAuth } from '../../lib/authContext'

const LABEL: Record<SubmissionType, string> = { quote: 'Quote requests', contact: 'Contact messages', feedback: 'Feedback', freight: 'Freight requests' }

export default function Dashboard() {
  const { token } = useAuth()
  const q = useQuery({ queryKey: ['admin', 'summary'], queryFn: () => adminApi.summary(token!), retry: false })
  const card = 'rounded-xl2 border border-line-soft bg-surface p-5 hover:bg-surface-2'
  return (
    <>
      <AdminTitle>Dashboard</AdminTitle>
      <h1 className="text-[length:var(--text-3xl)] font-extrabold">Dashboard</h1>
      {q.isLoading && <Loading />}
      {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
      {q.data && (
        <>
          <h2 className="mt-8 text-2xl font-extrabold">Submissions</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(LABEL) as SubmissionType[]).map((t) => (
              <li key={t}>
                <Link to={`/admin/submissions?type=${t}`} className={`${card} block`}>
                  <p className="font-semibold">{LABEL[t]}</p>
                  <p className="mt-2 font-display text-4xl font-extrabold">{q.data.submissions[t].new}<span className="sr-only"> new</span></p>
                  <p className="text-sm text-muted">new · {q.data.submissions[t].total} total</p>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-extrabold">Content</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            <li><Link to="/admin/blog" className={`${card} block`}><p className="font-semibold">Blog posts</p><p className="mt-2 text-lg">{q.data.posts.published} published · {q.data.posts.draft} draft</p></Link></li>
            <li><Link to="/admin/jobs" className={`${card} block`}><p className="font-semibold">Jobs</p><p className="mt-2 text-lg">{q.data.jobs.open} open · {q.data.jobs.closed} closed</p></Link></li>
          </ul>
        </>
      )}
    </>
  )
}
