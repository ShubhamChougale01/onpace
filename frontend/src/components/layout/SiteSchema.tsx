import { Helmet } from 'react-helmet-async'
import { useSite } from '../../hooks/queries'
import { FALLBACK_CONTACT } from '../../lib/contact'

/** Organization + LocalBusiness structured data, emitted on every public page. */
export function SiteSchema() {
  const { data } = useSite()
  const c = { ...FALLBACK_CONTACT, ...(data?.contact ?? {}) }
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const [city, rest = ''] = c.addressCity.split(',').map((s) => s.trim())
  const [region = '', postal = ''] = rest.split(/\s+(.*)/)
  const sameAs = Object.values(data?.socials ?? {}).filter(Boolean)
  const graph = [
    { '@type': 'Organization', '@id': `${origin}/#org`, name: 'onpace', url: `${origin}/`, logo: `${origin}/logo-glyph.svg`, ...(sameAs.length ? { sameAs } : {}) },
    {
      '@type': 'LocalBusiness',
      '@id': `${origin}/#local`,
      name: 'onpace',
      url: `${origin}/`,
      image: `${origin}/logo-glyph.svg`,
      telephone: c.phone,
      email: c.email,
      address: { '@type': 'PostalAddress', streetAddress: c.addressLine, addressLocality: city, addressRegion: region, postalCode: postal, addressCountry: 'CA' },
      parentOrganization: { '@id': `${origin}/#org` },
    },
  ]
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
    </Helmet>
  )
}
