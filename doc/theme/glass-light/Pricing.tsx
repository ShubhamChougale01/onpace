import { useState } from 'react';
import { Check } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';

interface Plan {
  id: string;
  name: string;
  monthly: number | null; // null = custom
  note: string;
  features: string[];
  recommended?: boolean;
}

const PLANS: Plan[] = [
  { id: 'starter', name: 'Starter', monthly: 0, note: 'pay per delivery', features: ['Same-day and next-day booking', 'Live tracking links', 'Email support'] },
  { id: 'growth', name: 'Growth', monthly: 249, note: 'volume rates', recommended: true, features: ['Everything in Starter', 'Scheduled pickups and returns', 'Proof of delivery and photos', 'Dedicated account manager'] },
  { id: 'enterprise', name: 'Enterprise', monthly: null, note: 'contract pricing', features: ['Warehousing and fulfilment', 'API and store integrations', 'Custom SLAs and reporting'] },
];

const YEARLY_DISCOUNT = 0.2;

function priceOf(plan: Plan, yearly: boolean): string {
  if (plan.monthly === null) return 'Custom';
  const v = yearly ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly;
  return `$${v}`;
}

/** Interactive: switch billing, select a plan. The selected plan rises to the elevated glass layer. */
export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [selected, setSelected] = useState('growth');
  const chosen = PLANS.find((p) => p.id === selected) ?? PLANS[1];

  return (
    <section className="block page" id="pricing" aria-labelledby="pricing-title">
      <div className="section-head">
        <span className="eyebrow">Plans</span>
        <h2 id="pricing-title">Pick the level of service you need</h2>
        <p>Demo pricing for the prototype. Final plans are confirmed with the client.</p>
      </div>
      <div className="billing">
        <span id="bill-m">Monthly</span>
        <button type="button" className="switch" role="switch" aria-checked={yearly} aria-labelledby="bill-y" onClick={() => setYearly((v) => !v)} />
        <span id="bill-y">Yearly</span>
        <span className="save">Save 20%</span>
      </div>
      <div className="grid-3" role="radiogroup" aria-label="Plan">
        {PLANS.map((p) => {
          const on = p.id === selected;
          return (
            <GlassCard key={p.id} as="article" variant={on ? 'heavy' : 'medium'} interactive className="plan" data-selected={on}>
              {p.recommended && <span className="badge">Recommended</span>}
              <h3>{p.name}</h3>
              <div className="price">
                {priceOf(p, yearly)}{' '}
                {p.monthly !== null && <small>per month, {yearly ? 'billed yearly' : 'billed monthly'}</small>}
                {p.monthly === null && <small>{p.note}</small>}
              </div>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={18} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <GlassButton kind={on ? 'primary' : 'ghost'} role="radio" aria-checked={on} onClick={() => setSelected(p.id)}>
                {on ? 'Selected' : `Select ${p.name}`}
              </GlassButton>
            </GlassCard>
          );
        })}
      </div>
      <GlassCard variant="light" className="summary" aria-live="polite">
        <span>
          {chosen.name} plan, {priceOf(chosen, yearly)}
          {chosen.monthly !== null ? ' per month' : ''}
        </span>
        <GlassButton href="#contact" kind="primary">
          Continue with {chosen.name}
        </GlassButton>
      </GlassCard>
    </section>
  );
}
