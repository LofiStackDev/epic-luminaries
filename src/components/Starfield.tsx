import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../voice'

/** Fixed, slowly drifting field of cream and gold stars behind the page. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cs = getComputedStyle(document.documentElement)
    const colors = ['--star-a', '--star-b', '--star-c'].map((v) => cs.getPropertyValue(v).trim() || '#F5F0E6')
    type Star = { x: number; y: number; r: number; c: string; tw: number; sp: number }
    let stars: Star[] = []
    let w = 0
    let h = 0

    const seed = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 6500)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.92 ? Math.random() * 0.9 + 0.2 : Math.random() * 1.4 + 0.8,
        c: colors[Math.random() < 0.7 ? 0 : Math.random() < 0.6 ? 1 : 2],
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.06 + 0.01,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.0012 + s.tw))
        ctx.globalAlpha = a
        ctx.fillStyle = s.c
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    seed()
    window.addEventListener('resize', seed)
    if (prefersReducedMotion()) {
      draw(0)
      return () => window.removeEventListener('resize', seed)
    }
    let raf = 0
    let lastDraw = 0
    const frame = (t: number) => {
      if (t - lastDraw < 33) {
        raf = requestAnimationFrame(frame)
        return
      }
      lastDraw = t
      for (const s of stars) {
        s.y -= s.sp
        if (s.y < -2) s.y = h + 2
      }
      draw(t)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', seed)
    }
  }, [])

  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}
