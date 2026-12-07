/** Abstract placeholder cover, deterministic per slug. Exposed to assistive tech via `alt`. */
export function CoverArt({ slug, alt, className = '' }: { slug: string; alt: string; className?: string }) {
  let h = 0
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) % 360
  const a = `hsl(${h} 70% 45%)`
  const b = `hsl(${(h + 60) % 360} 75% 55%)`
  return (
    <svg role="img" aria-label={alt} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className={`block w-full ${className}`}>
      <defs>
        <linearGradient id={`g-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#g-${slug})`} />
      <path d={`M0 ${140 + (h % 30)} C 100 ${80 + (h % 40)}, 200 ${180 - (h % 30)}, 400 ${90 + (h % 50)}`} stroke="white" strokeOpacity=".6" strokeWidth="3" strokeDasharray="8 8" fill="none" />
      <circle cx={60 + (h % 80)} cy="60" r="22" fill="white" fillOpacity=".25" />
    </svg>
  )
}
