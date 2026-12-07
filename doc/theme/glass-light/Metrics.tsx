import { useState } from 'react';
import { glassVars } from './glass.config';
import { GlassCard } from './GlassCard';

interface Metric {
  id: string;
  label: string;
  value: string;
  change: string;
  title: string;
  text: string;
  series: number[]; // seven days, 0 to 100 (relative bar height)
  unit: string;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const METRICS: Metric[] = [
  { id: 'ontime', label: 'On-time delivery', value: '98.7%', change: '+0.6 pts this week', title: 'On-time delivery', text: 'Share of parcels delivered inside the promised window. Demo values.', series: [88, 92, 90, 95, 97, 94, 99], unit: '%' },
  { id: 'speed', label: 'Average transit', value: '3.4 h', change: '−0.3 h this week', title: 'Average transit time', text: 'Pickup to doorstep for same-day orders across the GTA. Demo values.', series: [70, 66, 64, 60, 58, 55, 52], unit: 'h' },
  { id: 'volume', label: 'Parcels this month', value: '42,180', change: '+8.2% vs last month', title: 'Parcel volume', text: 'Parcels handled across all services. Demo values.', series: [50, 58, 62, 70, 76, 60, 84], unit: '' },
  { id: 'csat', label: 'Customer rating', value: '4.8 / 5', change: '+0.1 this week', title: 'Customer rating', text: 'Average rating from delivery confirmations. Demo values.', series: [92, 93, 94, 93, 95, 96, 96], unit: '' },
];

/** Metric cards are buttons: choose one to update the detail panel and bars. */
export function Metrics() {
  const [active, setActive] = useState(METRICS[0].id);
  const m = METRICS.find((x) => x.id === active) ?? METRICS[0];

  return (
    <section className="block page" id="metrics" aria-labelledby="metrics-title">
      <div className="section-head">
        <span className="eyebrow">Performance</span>
        <h2 id="metrics-title">Numbers your team can check every day</h2>
        <p>Select a metric to see the last seven days. These are illustrative demo values.</p>
      </div>
      <div className="grid-4" role="group" aria-label="Metrics">
        {METRICS.map((x) => (
          <button
            key={x.id}
            type="button"
            className="glass metric"
            aria-pressed={x.id === active}
            data-interactive="true"
            data-luminous="true"
            style={glassVars(x.id === active ? 'heavy' : 'medium')}
            onClick={() => setActive(x.id)}
          >
            <span className="k">{x.label}</span>
            <span className="v">{x.value}</span>
            <span className="d">{x.change}</span>
          </button>
        ))}
      </div>
      <GlassCard variant="heavy" className="metric-detail" aria-live="polite">
        <div>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
        </div>
        <div>
          <div className="bars" role="img" aria-label={`${m.title}, last seven days: ${m.series.join(', ')}`}>
            {m.series.map((v, i) => (
              <span key={DAYS[i]} style={{ height: `${v}%` }} />
            ))}
          </div>
          <div className="bar-days" aria-hidden="true">
            {DAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
