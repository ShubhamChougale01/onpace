import { Check } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';
import type { GlassVariant } from './glass.config';

interface Plan {
  name: string;
  price: string;
  note: string;
  features: string[];
  variant: GlassVariant;
  recommended?: boolean;
}

const PLANS: Plan[] = [
  { name: 'Starter', price: '$0', note: 'per month, pay per delivery', variant: 'light', features: ['Same-day and next-day booking', 'Live tracking links', 'Email support'] },
  { name: 'Growth', price: '$249', note: 'per month, volume rates', variant: 'heavy', recommended: true, features: ['Everything in Starter', 'Scheduled pickups and returns', 'Proof of delivery and photos', 'Dedicated account manager'] },
  { name: 'Enterprise', price: 'Custom', note: 'contract pricing', variant: 'medium', features: ['Warehousing and fulfilment', 'API and store integrations', 'Custom SLAs and reporting'] },
];

/** Plan tiers map to glass layers: the recommended plan sits one layer higher and is brighter. */
export function Pricing() {
  return (
    <section className="block page" id="pricing" aria-labelledby="pricing-title">
      <div className="section-head">
        <span className="eyebrow">Plans</span>
        <h2 id="pricing-title">Pick the level of service you need</h2>
        <p>Demo pricing for the prototype. Final plans are confirmed with the client.</p>
      </div>
      <div className="grid-3">
        {PLANS.map((p) => (
          <GlassCard key={p.name} as="article" variant={p.variant} interactive className={`plan${p.recommended ? ' reco' : ''}`}>
            {p.recommended && <span className="badge">Recommended</span>}
            <h3>{p.name}</h3>
            <div className="price">
              {p.price} <small>{p.note}</small>
            </div>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={18} aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <GlassButton href="#contact" kind={p.recommended ? 'primary' : 'ghost'}>
              Choose {p.name}
            </GlassButton>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
