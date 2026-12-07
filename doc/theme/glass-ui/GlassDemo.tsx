import { useState, type FormEvent } from 'react';
import './glass.css';
import { Features } from './Features';
import { Footer } from './Footer';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';
import { GlassInput } from './GlassInput';
import { GlassNavbar } from './GlassNavbar';
import { GradientBackground } from './GradientBackground';
import { Hero } from './Hero';
import { Pricing } from './Pricing';
import type { BackgroundScheme } from './glass.config';

/** Full page that composes every component. Mount <GlassDemo /> in main.tsx to preview. */
export function GlassDemo({ scheme = 'ocean' as BackgroundScheme }) {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
  const emailError = email && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter an email like name@company.com.' : undefined;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!emailError) setSent(true);
  }

  return (
    <>
      <GradientBackground scheme={scheme} />
      <GlassNavbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <section className="block page" id="contact" aria-labelledby="contact-title">
          <div className="section-head">
            <span className="eyebrow">Contact</span>
            <h2 id="contact-title">Request a quote</h2>
          </div>
          <GlassCard as="div" variant="medium" className="form-panel">
            <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 16 }}>
              <GlassInput label="Name" name="name" autoComplete="name" placeholder="Jordan Ellis" required />
              <GlassInput
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                required
              />
              <GlassInput label="Moving from" name="from" placeholder="Oakville, ON" hint="City and province." />
              <GlassButton type="submit" kind="primary">
                {sent ? 'Request sent' : 'Send request'}
              </GlassButton>
            </form>
          </GlassCard>
        </section>
      </main>
      <Footer />
    </>
  );
}
