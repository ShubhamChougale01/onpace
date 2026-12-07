import { Helmet } from 'react-helmet-async'

export function Seo({ title, description, path }: { title: string; description: string; path?: string }) {
  const full = title.startsWith('onpace') ? title : `${title} | onpace`
  const url = typeof window !== 'undefined' ? window.location.origin + (path ?? window.location.pathname) : undefined
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      {url && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="onpace" />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
    </Helmet>
  )
}
