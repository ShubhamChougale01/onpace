import { services } from '../data/services'
import { landing } from '../data/landing'
import ServiceTemplate from '../components/ServiceTemplate'

export function ServicePage({ slug }: { slug: string }) {
  const d = [...services, ...landing].find((s) => s.slug === slug)!
  return <ServiceTemplate data={d} />
}
