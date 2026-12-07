import { motion, useReducedMotion } from 'framer-motion';
import { PackageCheck } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';

/**
 * Three layers are visible here: the gradient and orbs (background), the hero panel (primary),
 * and the floating shipment chip (elevated, lower blur and higher fill).
 */
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="hero page" id="top" aria-labelledby="hero-title">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(14px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <GlassCard variant="medium" className="hero-panel">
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
            <GlassButton href="#features" kind="ghost">
              See services
            </GlassButton>
          </div>
        </GlassCard>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <GlassCard variant="heavy" className="float-chip" role="status" aria-label="Sample shipment status">
          <b>
            <PackageCheck size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 6 }} />
            ONB-100482 out for delivery
          </b>
          <span>Driver 14 is 2.1 km away. ETA 4:40 pm (demo data).</span>
        </GlassCard>
      </motion.div>
    </section>
  );
}
