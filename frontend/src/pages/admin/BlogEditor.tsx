import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ApiError } from '../../api'
import { adminApi } from '../../api/admin'
import type { AdminAuthor, AdminPost } from '../../api/types'
import { AdminTitle } from '../../components/admin/AdminLayout'
import { useAdminForm } from '../../components/admin/useAdminForm'
import { Markdown } from '../../components/blog/Markdown'
import { Button, ErrorState, Input, Loading, Select, Textarea } from '../../components/ui'
import { useAuth } from '../../lib/authContext'
import { postSchema, slugify } from '../../lib/adminSchemas'
import NotFound from '../NotFound'

const today = () => new Date().toISOString().slice(0, 10)

function PostForm({ post, authors }: { post?: AdminPost; authors: AdminAuthor[] }) {
  const { token } = useAuth()
  const qc = useQueryClient()
  const navigate = useNavigate()
  const justCreated = !!(useLocation().state as { created?: boolean } | null)?.created
  const [slugTouched, setSlugTouched] = useState(!!post)
  const [preview, setPreview] = useState(false)
  const f = useAdminForm(
    postSchema,
    {
      title: post?.title ?? '', slug: post?.slug ?? '', category: post?.category ?? '',
      author_id: String(post?.author_id ?? authors[0]?.id ?? ''), published_at: post?.published_at ?? today(),
      status: post?.status ?? 'draft', excerpt: post?.excerpt ?? '', cover_alt: post?.cover_alt ?? '', body: post?.body ?? '',
    },
    async (data) => {
      const saved = post ? await adminApi.updatePost(token!, post.id, data) : await adminApi.createPost(token!, data)
      qc.invalidateQueries({ queryKey: ['admin'] })
      qc.invalidateQueries({ queryKey: ['blog'] })
      qc.invalidateQueries({ queryKey: ['post'] })
      if (!post) navigate(`/admin/blog/${saved.id}`, { replace: true, state: { created: true } })
    },
    justCreated,
  )
  const title = f.field('title')
  return (
    <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="max-w-3xl space-y-2">
      <Input
        label="Title" required {...title}
        onChange={(e) => {
          title.onChange(e)
          if (!slugTouched) f.setValue('slug', slugify(e.target.value))
        }}
      />
      <Input label="Slug" required hint="Used in the URL: /blog/your-slug/" {...f.field('slug')}
        onChange={(e) => { setSlugTouched(true); f.field('slug').onChange(e) }} />
      <div className="grid gap-x-6 sm:grid-cols-2">
        <Input label="Category" required {...f.field('category')} />
        <Select label="Author" required {...f.field('author_id')}>
          {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </Select>
        <Input label="Publish date" required type="date" {...f.field('published_at')} />
        <Select label="Status" required {...f.field('status')}>
          <option value="draft">Draft (hidden from the public)</option>
          <option value="published">Published</option>
        </Select>
      </div>
      <Textarea label="Excerpt" required rows={3} {...f.field('excerpt')} />
      <Input label="Cover image description" hint="Alt text for the cover illustration" {...f.field('cover_alt')} />
      <div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold" id="body-mode">Body (markdown)</span>
          <button type="button" aria-pressed={preview} onClick={() => setPreview((p) => !p)} className="text-link underline">{preview ? 'Edit' : 'Preview'}</button>
        </div>
        {preview
          ? <div className="mt-1 rounded-md border-2 border-line p-4" aria-label="Body preview"><Markdown>{f.values.body as string || '*Nothing to preview yet.*'}</Markdown></div>
          : <Textarea label="Body" required rows={16} {...f.field('body')} />}
      </div>
      <div aria-live="polite" className="min-h-6 text-sm font-semibold">
        {f.formError && <span className="text-danger">{f.formError}</span>}
        {f.saved && <span className="text-brand">Post saved.</span>}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={f.pending} aria-busy={f.pending}>{f.pending ? 'Saving…' : f.values.status === 'published' ? 'Save and publish' : 'Save draft'}</Button>
        <Link to="/admin/blog" className="inline-flex min-h-11 items-center rounded-full border-2 border-line px-6 font-semibold hover:bg-surface-2">Back to posts</Link>
      </div>
    </form>
  )
}

export default function BlogEditor() {
  const { id } = useParams()
  const { token } = useAuth()
  const postId = id ? Number(id) : undefined
  const authors = useQuery({ queryKey: ['admin', 'authors'], queryFn: () => adminApi.authors(token!), retry: false })
  const post = useQuery({ queryKey: ['admin', 'post', postId], queryFn: () => adminApi.post(token!, postId!), enabled: postId !== undefined, retry: false })
  if (id !== undefined && Number.isNaN(postId)) return <NotFound />
  if (post.error instanceof ApiError && post.error.status === 404) return <NotFound />
  const heading = postId === undefined ? 'New post' : 'Edit post'
  return (
    <>
      <AdminTitle>{heading}</AdminTitle>
      <h1 className="mb-6 text-[length:var(--text-3xl)] font-extrabold">{heading}</h1>
      {(authors.isLoading || post.isLoading) && <Loading />}
      {(authors.isError || post.isError) && <ErrorState error={authors.error ?? post.error} />}
      {authors.data && (postId === undefined || post.data) && <PostForm key={post.data?.id ?? 'new'} post={post.data} authors={authors.data} />}
    </>
  )
}
