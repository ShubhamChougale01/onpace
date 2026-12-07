import { PageHero } from '../components/ui'
import { Accordion } from '../components/ui'
import { useSeo } from '../components/hooks'
import { generalFaqs } from '../data/faqs'
import { QuoteForm } from '../components/forms'

export default function Faqs() {
  useSeo('FAQs', 'Frequently asked questions about onpace services, coverage, tracking, quotes and integrations.')
  return (
    <>
      <PageHero title="Frequently Asked Questions About onpace" trail={[{ label: 'FAQs' }]} />
      <div className="container-x section max-w-5xl"><Accordion items={generalFaqs} /></div>
      <QuoteForm />
    </>
  )
}
