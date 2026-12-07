export function LogoGlyph({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B1F3A" />
      <path d="M14 44c10 0 8-24 18-24s8 24 18 24" fill="none" stroke="#1D6BFF" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="44" r="5" fill="#FF6B1A" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
      <LogoGlyph />
      <span>
        on<span className="text-brand">pace</span>
      </span>
      <span className="sr-only">— Move it on pace</span>
    </span>
  )
}
