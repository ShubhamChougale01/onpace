import { GlassCard } from './GlassCard';

const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'Services', links: ['Same-day', 'Next-day', 'Final mile', 'Warehousing'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Data security', 'Accessibility'] },
];

export function Footer() {
  return (
    <GlassCard as="footer" variant="light" className="glass-footer">
      <div className="foot-grid">
        <div>
          <h4>onpace</h4>
          <p style={{ maxWidth: '34ch' }}>Canadian 3PL and courier. Demo address: 100 Example Street, Oakville, ON.</p>
          <p style={{ marginTop: 10 }}>hello@onpace.example</p>
        </div>
        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="foot-bottom">
        <span>© 2026 onpace. Prototype content.</span>
        <span>
          <a href="#top">LinkedIn</a> · <a href="#top">Facebook</a> · <a href="#top">Instagram</a>
        </span>
      </div>
    </GlassCard>
  );
}
