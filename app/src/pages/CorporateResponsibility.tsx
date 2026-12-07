import { Download, FileText, ShieldCheck, HeartHandshake, Scale } from 'lucide-react'
import { PageHero, SectionHead } from '../components/ui'
import { useSeo } from '../components/hooks'

const dl = (name: string, text: string) => {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click(); URL.revokeObjectURL(url)
}

export default function CorporateResponsibility() {
  useSeo('Corporate Responsibility', 'Supplier diversity, Modern Slavery Act transparency, diversity and inclusion, ethics and code of conduct at onpace.')
  return (
    <>
      <PageHero title="Corporate Responsibility" sub="How we do business: responsibly, inclusively and transparently." trail={[{ label: 'Corporate Responsibility' }]} />
      <div className="container-x section space-y-16">
        <section aria-labelledby="sd"><SectionHead eyebrow="Supplier diversity" title="CAMSC Certification" />
          <div className="card flex items-start gap-4"><ShieldCheck className="h-8 w-8 shrink-0 text-link" aria-hidden /><p id="sd" className="text-muted">onpace holds Canadian Aboriginal and Minority Supplier Council (CAMSC) certification, valid <strong className="text-fg">04/11/2024 – 04/11/2025</strong>.</p></div></section>
        <section aria-labelledby="ms"><SectionHead eyebrow="Transparency" title="Modern Slavery Act" />
          <div className="card"><p className="text-muted">We are committed to transparency and to preventing forced and child labour in our operations and supply chains.</p>
            <blockquote className="my-5 border-l-4 border-accent pl-5 text-lg italic">“We will not tolerate modern slavery in any part of our business.” <footer className="mt-2 text-sm not-italic text-muted">— CEO, onpace (prototype placeholder quote)</footer></blockquote>
            <button id="ms" onClick={() => dl('modern-slavery-report.txt', 'Prototype placeholder for the Modern Slavery Act report.')} className="btn btn-primary"><FileText className="h-4 w-4" aria-hidden />View Report</button></div></section>
        <section className="grid gap-6 md:grid-cols-2">
          <div className="card"><HeartHandshake className="h-8 w-8 text-link" aria-hidden /><h2 className="mt-3 text-2xl font-bold">Diversity &amp; Inclusion</h2><p className="mt-3 text-muted">We welcome people of every background and build teams where everyone can contribute and grow.</p></div>
          <div className="card"><Scale className="h-8 w-8 text-link" aria-hidden /><h2 className="mt-3 text-2xl font-bold">Ethics &amp; Compliance</h2><p className="mt-3 text-muted">We comply with all applicable laws and regulations and hold ourselves to high ethical standards.</p></div>
        </section>
        <section aria-labelledby="coc"><SectionHead eyebrow="Code of Conduct" title="How we behave" />
          <ul id="coc" className="grid gap-5 md:grid-cols-3">
            {[['Integrity and Transparency', 'We are honest in our dealings and open about our performance.'], ['Accountability', 'We take ownership of our commitments and our mistakes.'], ['Respect', 'We treat colleagues, customers and communities with dignity.']].map(([t, d]) => <li key={t} className="card"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}
          </ul>
          <button onClick={() => dl('code-of-conduct.txt', 'Prototype placeholder for the onpace Code of Conduct.')} className="btn btn-accent mt-6"><Download className="h-4 w-4" aria-hidden />Download Code of Conduct</button></section>
      </div>
    </>
  )
}
