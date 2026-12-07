import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

/** Fades content in on scroll. Renders visible immediately under reduced motion or without IntersectionObserver. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const instant = prefersReducedMotion() || typeof IntersectionObserver === 'undefined'
  const [shown, setShown] = useState(instant)
  useEffect(() => {
    if (instant || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [instant])
  return (
    <div ref={ref} className={`transition duration-700 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${className}`}>
      {children}
    </div>
  )
}
