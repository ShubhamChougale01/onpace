import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { PageHero, Accordion } from '../components/ui'
import { useSeo } from '../components/hooks'
import { generalFaqs } from '../data/faqs'

export default function ThankYou() {
  useSeo('Thank You', 'Thanks for your message — we will contact you as soon as possible.')
  return (
    <>
      <PageHero title="Thank You" trail={[{ label: 'Thank You' }]} />
      <div className="container-x section">
        <div role="status" className="card mx-auto flex max-w-2xl flex-col items-center text-center !p-10">
          <CheckCircle2 className="h-14 w-14 text-green-600" aria-hidden />
          <h2 className="mt-4 text-2xl font-bold">Thanks for your message</h2>
          <p className="mt-3 text-muted">We're processing your message and will contact you as soon as possible.</p>
          <Link to="/" className="btn btn-primary mt-6">Back to Home</Link>
        </div>
        <div className="mx-auto mt-14 max-w-4xl"><h2 className="mb-5 text-2xl font-bold">Meanwhile, some quick answers</h2><Accordion items={generalFaqs.slice(0, 5)} /></div>
      </div>
    </>
  )
}
