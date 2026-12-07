import { Section } from '../ui'
import { QuoteForm } from './forms'

/** Shared "Get a Quote" block: embedded on Home, the Services hubs and every service page. */
export function QuoteSection({ id = 'quote' }: { id?: string }) {
  return (
    <Section id={id} title="Get a quote" intro="Tell us what you need moved and we will reply with a clear price, fast.">
      <div className="max-w-3xl rounded-xl2 border border-line-soft bg-surface p-6 sm:p-8">
        <QuoteForm />
      </div>
    </Section>
  )
}
