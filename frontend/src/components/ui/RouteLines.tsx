/** Animated route-line hero motif. Decorative; animation disabled under prefers-reduced-motion (see index.css). */
export function RouteLines() {
  const d = 'M-20 320 C 180 120, 360 440, 560 260 S 900 80, 1220 240'
  return (
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <path d={d} fill="none" stroke="var(--color-primary)" strokeWidth="3" opacity=".55" className="route-line" />
      <path d="M-20 400 C 240 300, 480 460, 760 340 S 1040 300, 1220 380" fill="none" stroke="var(--color-accent)" strokeWidth="2" opacity=".5" className="route-line" />
      <circle r="9" fill="var(--color-accent)" className="route-truck" style={{ offsetPath: `path('${d}')` }} />
    </svg>
  )
}
