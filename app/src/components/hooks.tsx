import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

export function useSeo(title: string, description?: string) {
  useEffect(() => {
    document.title = title === site.name ? title : `${title} | ${site.name}`
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])
}

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen] as const
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: React.ReactNode; className?: string; delay?: number; as?: React.ElementType }) {
  const [ref, seen] = useInView<HTMLElement>()
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

/** Parses "100M+", "99.8%", "10,000+" and counts the numeric part up. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/)
  const [ref, seen] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(0)
  const target = m ? parseFloat(m[2].replace(/,/g, '')) : 0
  const decimals = m && m[2].includes('.') ? m[2].split('.')[1].length : 0
  const comma = !!m && m[2].includes(',')
  useEffect(() => {
    if (!seen || !m) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600)
      setN(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span>{value}</span>
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toString()
  const text = comma ? Number(shown).toLocaleString('en-CA', { minimumFractionDigits: decimals }) : shown
  return <span ref={ref}>{m[1]}{text}{m[3]}</span>
}
