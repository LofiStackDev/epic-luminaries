import { useEffect, useRef } from 'react'
import { prefersReducedMotion, signal } from '../voice'

/** Row of bars that follows the shared voice level while `active`. */
export function Wave({ active, bars = 28, className }: { active: boolean; bars?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const kids = Array.from(el.children) as HTMLElement[]
    const phase = kids.map((_, i) => i * 0.7 + Math.random())
    if (!active || prefersReducedMotion()) {
      kids.forEach((k, i) => (k.style.transform = `scaleY(${active ? 0.5 : 0.12 + 0.06 * Math.sin(i)})`))
      return
    }
    let raf = 0
    const frame = (t: number) => {
      const lv = signal.level
      kids.forEach((k, i) => {
        const env = Math.sin((i / (kids.length - 1)) * Math.PI) * 0.7 + 0.3
        const n = 0.5 + 0.5 * Math.sin(t * 0.012 + phase[i]) * Math.sin(t * 0.005 + phase[i] * 2)
        k.style.transform = `scaleY(${Math.max(0.08, Math.min(1, env * lv * (0.6 + n * 1.1)))})`
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [active, bars])

  return (
    <div ref={ref} className={`wave ${active ? 'is-live' : ''} ${className ?? ''}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}
