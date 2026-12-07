import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

/** Counts up the numeric part of values like "100M+" or "99.8%" once visible. Static under reduced motion. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : NaN
  const decimals = m?.[2].includes('.') ? (m[2].split('.')[1]?.length ?? 0) : 0
  const instant = Number.isNaN(target) || prefersReducedMotion() || typeof IntersectionObserver === 'undefined'
  const [n, setN] = useState(instant ? target : 0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (instant || !ref.current) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1200)
        setN(target * (1 - (1 - p) ** 3))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [instant, target])
  if (!m) return <span>{value}</span>
  return <span ref={ref} aria-label={value}>{m[1]}{n.toFixed(decimals)}{m[3]}</span>
}
