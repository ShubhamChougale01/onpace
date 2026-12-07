import { Link } from 'react-router-dom'
import type { PostSummary } from '../../api/types'
import { fmtDate } from '../../lib/format'
import { ROUTES } from '../../lib/routes'
import { Card } from '../ui'
import { CoverArt } from './CoverArt'

/** Post card: titles are h3, so place under an h2. */
export function PostCard({ p, cover = false }: { p: PostSummary; cover?: boolean }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden !p-0">
      {cover && <CoverArt slug={p.slug} alt={p.cover_alt} className="h-36 object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-muted">
          {p.category} · <time dateTime={p.published_at}>{fmtDate(p.published_at)}</time>
        </p>
        <h3 className="mt-2 text-lg font-bold">
          <Link to={`${ROUTES.blog}${p.slug}/`} className="hover:underline">{p.title}</Link>
        </h3>
        <p className="mt-2 text-muted">{p.excerpt}</p>
      </div>
    </Card>
  )
}
