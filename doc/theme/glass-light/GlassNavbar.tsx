import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GlassButton } from './GlassButton';
import { GlassCard } from './GlassCard';

export interface NavLink {
  label: string;
  href: string;
}

export interface GlassNavbarProps {
  links?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: 'Services', href: '#features' },
  { label: 'Performance', href: '#metrics' },
  { label: 'Plans', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="onpace home">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="10" fill="#1F5FD6" />
        <path d="M7 22 C12 22 11 12 16 12 S21 20 25 9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="25" cy="9" r="2.6" fill="#FFCBA8" />
      </svg>
      onpace
    </a>
  );
}

/** Floating glass bar. It stays frosted at all times and gains a little density once the page scrolls. */
export function GlassNavbar({ links = DEFAULT_LINKS, ctaLabel = 'Get a quote', ctaHref = '#contact' }: GlassNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="glass-nav" data-scrolled={scrolled}>
      <Logo />
      <nav className="nav-links" aria-label="Primary">
        {links.map((l) => (
          <a key={l.href} className="nav-link" href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <GlassButton href={ctaHref} kind="primary">
        {ctaLabel}
      </GlassButton>
      <button
        type="button"
        className="glass-btn nav-toggle"
        data-kind="ghost"
        aria-expanded={open}
        aria-controls="nav-sheet"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      {open && (
        <GlassCard id="nav-sheet" variant="heavy" className="nav-sheet" luminous={false}>
          {links.map((l) => (
            <a key={l.href} className="nav-link" href={l.href} onClick={() => setOpen(false)} style={{ padding: '10px 14px' }}>
              {l.label}
            </a>
          ))}
        </GlassCard>
      )}
    </header>
  );
}
