import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'
import { sampleJobs } from '../data/jobs'

export default function Opportunities() {
  useSeo('Current Opportunities', 'Open positions at onpace.')
  const [demo, setDemo] = useState(false)
  return (
    <>
      <PageHero title="Open Positions" trail={[{ label: 'Careers', to: '/careers/' }, { label: 'Current Opportunities' }]} />
      <div className="container-x section">
        <label className="mb-6 flex w-fit cursor-pointer items-center gap-3 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">
          <input type="checkbox" checked={demo} onChange={(e) => setDemo(e.target.checked)} className="h-4 w-4 accent-brand" />
          Show sample jobs (prototype demo)
        </label>
        <div className="overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Open positions</caption>
            <thead className="bg-surface-2 text-sm uppercase tracking-wide"><tr><th scope="col" className="p-4">Position</th><th scope="col" className="p-4">Location</th><th scope="col" className="p-4">Type</th><th scope="col" className="p-4">Apply</th></tr></thead>
            <tbody className="divide-y divide-line">
              {demo ? sampleJobs.map((j) => (
                <tr key={j.title}><th scope="row" className="p-4 font-semibold">{j.title}</th><td className="p-4 text-muted">{j.location}</td><td className="p-4 text-muted">{j.type}</td><td className="p-4"><Link className="font-bold text-link underline" to="/contact-us/">Apply</Link></td></tr>
              )) : <tr><td colSpan={4} className="p-8 text-center text-muted">No posts were found. Please check back soon.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
