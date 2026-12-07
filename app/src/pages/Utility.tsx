import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, PackageSearch, CheckCircle2, Circle, ShoppingCart, CreditCard, User } from 'lucide-react'
import { PageHero } from '../components/ui'
import { useSeo } from '../components/hooks'
import { DynamicForm, type FieldDef } from '../components/forms'

const freight: FieldDef[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'pickup', label: 'Pick-up address', required: true },
  { name: 'delivery', label: 'Delivery address', required: true },
  { name: 'freight', label: 'Freight type (LTL / FTL / parcel)', required: true },
  { name: 'weight', label: 'Approx. weight and dimensions' },
  { name: 'details', label: 'Additional details', type: 'textarea' },
]

export function RequestFreight() {
  useSeo('Request A Freight', 'Request a freight quote from onpace.')
  return (
    <>
      <PageHero title="Request A Freight" sub="Tell us what you need to move. (The live site's form is broken — this prototype implements it.)" trail={[{ label: 'Request A Freight' }]} />
      <div className="container-x section max-w-4xl"><div className="card !p-8"><DynamicForm id="freight" fields={freight} submit="Request Freight Quote" /></div></div>
    </>
  )
}

function Shell({ title, icon: I, children, meta }: { title: string; icon: typeof User; children: React.ReactNode; meta: string }) {
  useSeo(title, meta)
  return (
    <>
      <PageHero title={title} trail={[{ label: title }]} />
      <div className="container-x section max-w-3xl">
        <p role="note" className="mb-6 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">Prototype demo shell. The live site uses empty WooCommerce pages here and does not link them in the navigation.</p>
        <div className="card flex flex-col items-center !p-10 text-center"><I className="h-12 w-12 text-link" aria-hidden />{children}</div>
      </div>
    </>
  )
}
export const Cart = () => <Shell title="Cart" icon={ShoppingCart} meta="Your cart"><p className="mt-4 text-lg font-semibold">Your cart is currently empty.</p><Link to="/services/" className="btn btn-primary mt-6">Browse services</Link></Shell>
export const Checkout = () => <Shell title="Checkout" icon={CreditCard} meta="Checkout"><p className="mt-4 text-lg font-semibold">Checkout is unavailable because your cart is empty.</p><Link to="/cart/" className="btn btn-primary mt-6">Return to cart</Link></Shell>
export const MyAccount = () => <Shell title="My account" icon={User} meta="My account"><p className="mt-4 text-lg font-semibold">Log in to view orders and account details.</p><Link to="/customer-login/" className="btn btn-primary mt-6">Customer Login</Link></Shell>

export function Login() {
  useSeo('Customer Login', 'Customer login (prototype stand-in for the external TMS).')
  const [e, setE] = useState(''); const [p, setP] = useState(''); const [err, setErr] = useState(''); const [ok, setOk] = useState(false)
  return (
    <>
      <PageHero title="Customer Login" trail={[{ label: 'Customer Login' }]} />
      <div className="container-x section max-w-xl">
        <p role="note" className="mb-6 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">Prototype stand-in for the external TMS portal (the onpace TMS). No credentials are stored or sent.</p>
        <form noValidate className="card space-y-5 !p-8" onSubmit={(ev) => { ev.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || !p) { setErr('Enter a valid email and your password.'); setOk(false); return } setErr(''); setOk(true) }}>
          <Lock className="h-8 w-8 text-link" aria-hidden />
          <div><label className="label" htmlFor="le">Email</label><input id="le" type="email" autoComplete="username" className="field" value={e} onChange={(x) => setE(x.target.value)} /></div>
          <div><label className="label" htmlFor="lp">Password</label><input id="lp" type="password" autoComplete="current-password" className="field" value={p} onChange={(x) => setP(x.target.value)} /></div>
          {err && <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{err}</p>}
          {ok && <p role="status" className="text-sm font-medium text-green-700 dark:text-green-400">Demo only: in production this signs you in to the TMS.</p>}
          <button className="btn btn-accent w-full">Log in</button>
        </form>
      </div>
    </>
  )
}

const steps = ['Order created', 'Picked up', 'In transit', 'Out for delivery', 'Delivered']
export function Track() {
  useSeo('Track Your Order', 'Track your onpace shipment (prototype stand-in).')
  const [q, setQ] = useState(''); const [res, setRes] = useState<number | null>(null); const [err, setErr] = useState('')
  const lookup = (ev: React.FormEvent) => {
    ev.preventDefault()
    const v = q.trim()
    if (!v) { setErr('Enter a tracking number.'); setRes(null); return }
    setErr(''); setRes(v.length % 5)
  }
  return (
    <>
      <PageHero title="Track Your Order" trail={[{ label: 'Track Your Order' }]} />
      <div className="container-x section max-w-2xl">
        <p role="note" className="mb-6 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">Prototype stand-in for the external TMS tracking form. Any tracking number returns a sample timeline.</p>
        <form noValidate onSubmit={lookup} className="card flex flex-col gap-4 !p-8 sm:flex-row sm:items-end">
          <div className="flex-1"><label className="label" htmlFor="tn">Tracking number</label><input id="tn" className="field" value={q} onChange={(x) => setQ(x.target.value)} placeholder="e.g. GL123456789" aria-describedby={err ? 'tn-err' : undefined} /></div>
          <button className="btn btn-accent"><PackageSearch className="h-4 w-4" aria-hidden />Track</button>
        </form>
        {err && <p id="tn-err" role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{err}</p>}
        {res !== null && (
          <section aria-live="polite" className="card mt-6 !p-8">
            <h2 className="text-xl font-bold">Status for {q.trim()}</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  {i <= res ? <CheckCircle2 className="h-6 w-6 text-green-600" aria-hidden /> : <Circle className="h-6 w-6 text-muted" aria-hidden />}
                  <span className={i <= res ? 'font-semibold' : 'text-muted'}>{s}{i === res && <span className="ml-2 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-navy">Current</span>}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </>
  )
}
