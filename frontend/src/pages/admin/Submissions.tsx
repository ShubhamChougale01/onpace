import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Download, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { adminApi } from '../../api/admin'
import type { Submission, SubmissionStatus, SubmissionType } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { Button, EmptyState, ErrorState, Loading } from '../../components/ui'
import { useAuth } from '../../lib/authContext'

const TYPES: { id: SubmissionType; label: string }[] = [
  { id: 'quote', label: 'Quotes' }, { id: 'contact', label: 'Contact' },
  { id: 'feedback', label: 'Feedback' }, { id: 'freight', label: 'Freight' },
]
const STATUSES: SubmissionStatus[] = ['new', 'read', 'done']

const s = (v: unknown) => (v == null ? '' : String(v))
const who = (r: Submission) => (r.name ? s(r.name) : `${s(r.first_name)} ${s(r.last_name)}`.trim())
const summary = (t: SubmissionType, r: Submission) =>
  t === 'quote' ? `${s(r.moving_from)} → ${s(r.moving_to)}`
  : t === 'freight' ? `${s(r.pickup)} → ${s(r.dropoff)}`
  : t === 'feedback' ? s(r.subject)
  : s(r.request).slice(0, 80)
const when = (iso: string) => new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })
const label = (k: string) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())

function Detail({ row, type, onClose, onStatus, saving, saved }: {
  row: Submission; type: SubmissionType; onClose: () => void; onStatus: (s: SubmissionStatus) => void; saving: boolean; saved: boolean
}) {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    close.current?.focus()
    return () => opener?.focus?.()
  }, [])
  return (
    <aside
      role="dialog"
      aria-labelledby="sub-detail-h"
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className="fixed inset-y-0 right-0 z-[60] w-full max-w-md overflow-y-auto border-l border-line bg-surface p-6 shadow-[var(--shadow-lift)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id="sub-detail-h" className="text-xl font-extrabold">{TYPES.find((t) => t.id === type)!.label.replace(/s$/, '')} #{row.id}</h2>
        <button ref={close} type="button" onClick={onClose} aria-label="Close details" className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-2">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-4">
        <label htmlFor="sub-status" className="text-sm font-semibold">Status</label>
        <select id="sub-status" value={row.status} disabled={saving} onChange={(e) => onStatus(e.target.value as SubmissionStatus)} className="mt-1 block min-h-11 w-full rounded-md border-2 border-line bg-surface px-4">
          {STATUSES.map((x) => <option key={x} value={x}>{label(x)}</option>)}
        </select>
        <p role="status" className="mt-1 min-h-5 text-sm text-muted">{saving ? 'Saving…' : saved ? 'Status saved.' : ''}</p>
      </div>
      <dl className="mt-4 space-y-3">
        {Object.entries(row).filter(([k]) => k !== 'status').map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm font-semibold text-muted">{label(k)}</dt>
            <dd className="whitespace-pre-wrap break-words">{k === 'created_at' ? when(s(v)) : s(v) || '—'}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

export default function Submissions() {
  const { token } = useAuth()
  const qc = useQueryClient()
  const [params] = useSearchParams()
  const type = (TYPES.find((t) => t.id === params.get('type'))?.id ?? 'quote') as SubmissionType
  const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1)
  const [openId, setOpenId] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const [exportError, setExportError] = useState('')

  const key = ['admin', 'submissions', type, page]
  const q = useQuery({ queryKey: key, queryFn: () => adminApi.submissions(token!, type, page), retry: false })
  const m = useMutation({
    mutationFn: ({ id, status }: { id: number; status: SubmissionStatus }) => adminApi.setStatus(token!, type, id, status),
    onSuccess: (row) => {
      setSaved(true)
      qc.setQueryData(key, (old: typeof q.data) => old && { ...old, items: old.items.map((r) => (r.id === row.id ? row : r)) })
      qc.invalidateQueries({ queryKey: ['admin', 'summary'] })
    },
  })
  const open = q.data?.items.find((r) => r.id === openId) ?? null
  const pages = q.data ? Math.max(1, Math.ceil(q.data.total / q.data.page_size)) : 1
  const to = (t: string, p = 1) => `?type=${t}${p > 1 ? `&page=${p}` : ''}`
  const chip = (on: boolean) => `inline-flex min-h-11 items-center rounded-full px-5 font-semibold ${on ? 'bg-brand text-on-brand' : 'border border-line hover:bg-surface-2'}`

  async function exportCsv() {
    setExportError('')
    try {
      const blob = await adminApi.exportCsv(token!, type)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${type}-submissions.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setExportError('Could not export. Please try again.')
    }
  }

  return (
    <>
      <AdminTitle>Submissions</AdminTitle>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:var(--text-3xl)] font-extrabold">Submissions</h1>
        <Button variant="ghost" onClick={exportCsv}><Download size={18} aria-hidden="true" /> Export CSV</Button>
      </div>
      <p role="alert" className="min-h-6 text-sm font-semibold text-danger">{exportError}</p>
      <nav aria-label="Submission type" className="mt-2">
        <ul className="flex flex-wrap gap-3">
          {TYPES.map((t) => (
            <li key={t.id}><Link to={to(t.id)} aria-current={t.id === type ? 'true' : undefined} className={chip(t.id === type)} onClick={() => setOpenId(null)}>{t.label}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="mt-6" aria-live="polite">
        {q.isLoading && <Loading label="Loading submissions…" />}
        {q.isError && <ErrorState error={q.error} onRetry={() => q.refetch()} />}
        {q.data && q.data.items.length === 0 && <EmptyState title="No submissions yet">New {type} submissions will appear here.</EmptyState>}
      </div>
      {q.data && q.data.items.length > 0 && (
        <div className="relative overflow-x-auto rounded-xl2 border border-line-soft">
          <table className="w-full min-w-[40rem] text-left">
            <caption className="sr-only">{TYPES.find((t) => t.id === type)!.label} submissions, newest first</caption>
            <thead className="bg-surface-2">
              <tr>{['Received', 'From', 'Details', 'Status', 'Actions'].map((h) => <th key={h} scope="col" className="px-4 py-3">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {q.data.items.map((r) => (
                <tr key={r.id} className={r.status === 'new' ? 'font-semibold' : ''}>
                  <td className="px-4 py-3">{when(r.created_at)}</td>
                  <td className="px-4 py-3">{who(r)}<br /><span className="text-sm font-normal text-muted">{s(r.email)}</span></td>
                  <td className="px-4 py-3">{summary(type, r)}</td>
                  <td className="px-4 py-3">{label(r.status)}</td>
                  <td className="px-4 py-3">
                    <button type="button" className="text-link underline" onClick={() => { setSaved(false); setOpenId(r.id) }}>
                      View<span className="sr-only"> {type} #{r.id} from {who(r)}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-6">
          <ul className="flex flex-wrap items-center gap-2">
            {page > 1 && <li><Link to={to(type, page - 1)} className={chip(false)}>Previous</Link></li>}
            <li className="px-3 text-sm text-muted">Page {page} of {pages}</li>
            {page < pages && <li><Link to={to(type, page + 1)} className={chip(false)}>Next</Link></li>}
          </ul>
        </nav>
      )}
      {open && (
        <Detail row={open} type={type} onClose={() => setOpenId(null)} saving={m.isPending} saved={saved && !m.isPending}
          onStatus={(status) => { setSaved(false); m.mutate({ id: open.id, status }) }} />
      )}
      {m.isError && <p role="alert" className="mt-4 text-sm font-semibold text-danger">Could not update the status. Please try again.</p>}
    </>
  )
}
