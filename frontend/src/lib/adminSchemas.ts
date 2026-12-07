import { z } from 'zod'

/** Mirrors backend/app/schemas/admin.py. */
const req = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`)

export const postSchema = z.object({
  title: req('Title', 200),
  slug: req('Slug', 120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens'),
  category: req('Category', 80),
  author_id: z.string().min(1, 'Choose an author').transform(Number),
  published_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a date'),
  status: z.enum(['draft', 'published']),
  excerpt: req('Excerpt', 500),
  cover_alt: z.string().trim().max(200, 'Cover description must be 200 characters or fewer'),
  body: req('Body', 50000),
})

export const jobSchema = z.object({
  title: req('Title', 160),
  location: req('Location', 120),
  type: req('Type', 60),
  description: req('Description', 5000),
  apply_email: req('Apply email', 160).regex(/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/, 'Enter a valid email address'),
  is_open: z.boolean(),
})

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120)
