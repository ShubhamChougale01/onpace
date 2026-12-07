import { motion, useReducedMotion } from 'framer-motion';
import { Clock, MapPin, Truck } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';

const HERO_FEATURES = [
  { icon: Clock, title: 'Same-day delivery', text: 'Book by noon, delivered by evening.' },
  { icon: Truck, title: 'Final-mile drops', text: 'Scheduled, with proof of delivery.' },
  { icon: MapPin, title: 'Live tracking', text: 'A timeline your customers can open.' },
];

/** Headline on the daylight canvas, an elevated tracking card, and three glass feature cards. */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 24, filter: 'blur(10px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
  });

  return (
    <section className="hero page" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <motion.div {...rise(0)}>
          <span className="eyebrow">Canadian 3PL and courier</span>
          <h1 id="hero-title">Every mile, accounted for.</h1>
          <p className="lead">
            Same-day, next-day and rush delivery across the GTA, with warehousing and live tracking your customers can follow from
            pickup to doorstep.
          </p>
          <div className="cta-row">
            <GlassButton href="#contact" kind="primary">
              Get a quote
            </GlassButton>
            <GlassButton href="#pricing" kind="ghost">
              View plans
            </GlassButton>
          </div>
        </motion.div>
        <motion.div {...rise(0.15)}>
          <GlassCard variant="heavy" className="track" aria-label="Sample shipment">
            <div>
              <h3>Shipment ONB-100482</h3>
              <p className="sub">Oakville, ON to Toronto, ON · ETA 4:40 pm (demo)</p>
            </div>
            <ol className="steps">
              <li className="done">
                <span className="d" />
                <span>
                  Picked up<small>Oakville hub · 9:12 am</small>
                </span>
              </li>
              <li className="done">
                <span className="d" />
                <span>
                  Sorted<small>Mississauga depot · 11:30 am</small>
                </span>
              </li>
              <li className="now">
                <span className="d" />
                <span>
                  Out for delivery<small>Driver 14 · 2.1 km away</small>
                </span>
              </li>
            </ol>
          </GlassCard>
        </motion.div>
      </div>
      <motion.div className="grid-3 hero-cards" id="features" {...rise(0.3)}>
        {HERO_FEATURES.map(({ icon: Icon, title, text }) => (
          <GlassCard key={title} as="article" variant="medium" interactive className="feature">
            <span className="ic">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </GlassCard>
        ))}
      </motion.div>
    </section>
  );
}
