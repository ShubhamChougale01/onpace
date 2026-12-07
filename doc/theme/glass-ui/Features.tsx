import { Clock, MapPin, PackageCheck, ShieldCheck, Truck, Warehouse, type LucideIcon } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  { icon: Clock, title: 'Same-day delivery', text: 'Book by noon and receive by evening, with a live status link.' },
  { icon: Truck, title: 'Final-mile delivery', text: 'Scheduled drops, proof of delivery and automatic re-attempts.' },
  { icon: Warehouse, title: 'Warehousing', text: 'Pick, pack and ship from facilities close to major routes.' },
  { icon: MapPin, title: 'Live tracking', text: 'Every parcel has a timeline your customers can open any time.' },
  { icon: ShieldCheck, title: 'Secure handling', text: 'Signed handoffs and handling rules for regulated goods.' },
  { icon: PackageCheck, title: 'E-commerce ready', text: 'Plug into your store for pickups, returns and exchanges.' },
];

export function Features() {
  return (
    <section className="block page" id="features" aria-labelledby="features-title">
      <div className="section-head">
        <span className="eyebrow">Services</span>
        <h2 id="features-title">One partner from warehouse door to customer door</h2>
        <p>Each service shares the same tracking, support and reporting, so your team learns one system.</p>
      </div>
      <div className="grid-3">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <GlassCard key={title} as="article" variant="medium" interactive className="feature">
            <span className="ic">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
