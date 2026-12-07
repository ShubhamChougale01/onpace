import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [show, setShow] = useState(() => { try { return !localStorage.getItem('gl-cookie') } catch { return true } })
  if (!show) return null
  const set = (v: string) => { try { localStorage.setItem('gl-cookie', v) } catch { /* ignore */ } setShow(false) }
  return (
    <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-2xl border border-line bg-surface p-5 shadow-lift">
      <p className="text-sm text-muted">We use cookies to run this site and understand how it is used. Read our <Link to="/privacy-policy/" className="font-semibold text-link underline">Privacy Policy</Link>.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => set('accepted')} className="btn btn-primary !py-2">Accept</button>
        <button onClick={() => set('rejected')} className="btn btn-ghost !py-2">Reject non-essential</button>
      </div>
    </div>
  )
}
