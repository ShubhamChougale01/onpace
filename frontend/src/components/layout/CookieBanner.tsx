import { useState } from 'react'

const KEY = 'onpace-cookie-consent'
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }

/** UI only: stores the visitor's choice, nothing is tracked either way. */
export default function CookieBanner() {
  const [choice, setChoice] = useState<string | null>(read)
  if (choice) return null
  const save = (v: 'accepted' | 'declined') => {
    try { localStorage.setItem(KEY, v) } catch { /* storage blocked: banner just closes for this visit */ }
    setChoice(v)
  }
  return (
    <section aria-label="Cookie notice" className="print:hidden fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-xl2 border border-line-soft bg-surface p-5 shadow-[var(--shadow-lift)]">
      <p className="text-sm">We use essential cookies to make this prototype work. No analytics or advertising cookies are set.</p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" onClick={() => save('accepted')} className="min-h-11 rounded-full bg-brand px-5 font-semibold text-on-brand">Accept</button>
        <button type="button" onClick={() => save('declined')} className="min-h-11 rounded-full border-2 border-line px-5 font-semibold">Decline</button>
      </div>
    </section>
  )
}
