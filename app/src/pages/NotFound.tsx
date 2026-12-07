import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'

export default function NotFound() {
  useSeo('Page not found')
  return (
    <>
      <PageHero title="Page not found" sub="That route does not exist in the prototype." trail={[{ label: '404' }]}><Link to="/" className="btn btn-accent">Back to Home</Link></PageHero>
    </>
  )
}
