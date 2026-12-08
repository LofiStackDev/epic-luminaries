import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../voice'

export function useInView<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return { ref, inView }
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\[]{}=+*#'

/** Heading that decodes from machine glyphs into its text when it scrolls into view. */
export function Decode({ text, as: Tag = 'h2', className }: { text: string; as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'; className?: string }) {
  const { ref, inView } = useInView<HTMLElement>()
  const [out, setOut] = useState(text)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current || prefersReducedMotion()) return
    started.current = true
    const chars = [...text]
    // each character locks in at its own moment; the whole line settles within ~1.1s
    const settle = chars.map((_, i) => 120 + (i / chars.length) * 700 + Math.random() * 280)
    const start = performance.now()
    let raf = 0
    const tick = () => {
      const ms = performance.now() - start
      let done = true
      setOut(
        chars
          .map((c, i) => {
            if (c === ' ' || ms >= settle[i]) return c
            done = false
            return GLYPHS[(Math.random() * GLYPHS.length) | 0]
          })
          .join(''),
      )
      if (!done) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // guarantee the real text even if frames are throttled
    const failsafe = window.setTimeout(() => {
      cancelAnimationFrame(raf)
      setOut(text)
    }, 1400)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(failsafe)
      setOut(text)
    }
  }, [inView, text])

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}

/** Wrapper that tilts in 3D toward the pointer and exposes --gx/--gy for a glare layer. */
export function Tilt({ children, max = 7, className, style }: { children: ReactNode; max?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
        el.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
        el.style.setProperty('--gx', `${x * 100}%`)
        el.style.setProperty('--gy', `${y * 100}%`)
      })
    }
    const leave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [max])
  return (
    <div ref={ref} className={`tilt ${className ?? ''}`} style={style}>
      {children}
    </div>
  )
}

/**
 * Custom cursor (desktop, fine pointers only): a precise dot that tracks the
 * pointer exactly, and an astrolabe ring that follows with inertia. The ring
 * expands over interactive elements and shows a context label from the
 * nearest [data-cursor] attribute (e.g. "Drag" on the 3D ring).
 */
export function Reticle() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia('(pointer: fine)').matches) return
    const ring = el.querySelector<HTMLElement>('.cursor-ring')!
    const dot = el.querySelector<HTMLElement>('.cursor-dot')!
    const label = el.querySelector<HTMLElement>('.cursor-label')!
    const still = prefersReducedMotion()
    document.documentElement.classList.add('has-cursor')
    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let raf = 0
    let shown = ''
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tx = e.clientX
      ty = e.clientY
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      el.classList.remove('is-out')
      const target = e.target as Element
      const tagged = target.closest?.('[data-cursor]') as HTMLElement | null
      const hit = target.closest?.('a, button, summary, [role="tab"], [data-cursor]')
      const text = tagged?.dataset.cursor ?? ''
      el.classList.toggle('is-hover', !!hit)
      el.classList.toggle('has-label', !!text)
      if (text !== shown) {
        shown = text
        label.textContent = text
      }
    }
    const down = () => el.classList.add('is-down')
    const up = () => el.classList.remove('is-down')
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) el.classList.add('is-out')
    }
    const tick = () => {
      const k = still ? 1 : 0.2
      x += (tx - x) * k
      y += (ty - y) * k
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerout', out)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerout', out)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])
  return (
    <div ref={ref} className="cursor is-out" aria-hidden="true">
      <div className="cursor-ring">
        <svg viewBox="0 0 64 64" className="cursor-astro">
          <circle cx="32" cy="32" r="22" className="c-orbit" />
          <circle cx="32" cy="32" r="22" className="c-arc" />
          <path d="M32 4v7M32 53v7M4 32h7M53 32h7" className="c-ticks" />
        </svg>
        <span className="cursor-label" />
      </div>
      <div className="cursor-dot" />
    </div>
  )
}

/** Pulls its child gently toward the pointer (desktop only). */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * strength
      const y = (e.clientY - (r.top + r.height / 2)) * strength
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const leave = () => (el.style.transform = '')
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  )
}

/** Tracks the pointer inside an element as --sx/--sy for spotlight effects. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--sx', `${e.clientX - r.left}px`)
      el.style.setProperty('--sy', `${e.clientY - r.top}px`)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])
  return ref
}

/** Counts up to `to` once visible. */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const [n, setN] = useState(prefersReducedMotion() ? to : 0)
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}
