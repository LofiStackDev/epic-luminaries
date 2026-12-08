import { useEffect, useRef } from 'react'
import { LINKS, LOGO, RING, byId, portrait } from '../data'
import { prefersReducedMotion } from '../voice'

const EXPLORE = [
  ['#demo', 'Live demo'],
  ['#how', 'How it works'],
  ['#pantheon', 'Luminaries'],
  ['#memorials', 'Memorials'],
  ['#pricing', 'Pricing'],
]
const COMPANY = [
  [LINKS.about, 'About'],
  [LINKS.help, 'Help'],
  [LINKS.signIn, 'Sign in'],
]
const LEGAL = [
  [LINKS.privacy, 'Privacy'],
  [LINKS.terms, 'Terms'],
  [LINKS.refund, 'Refund policy'],
]

/**
 * Gilded footer: an orbiting emblem of luminaries around the logo, link
 * columns, and a giant engraved wordmark lit by a gold light that follows
 * the pointer (and drifts on its own when idle).
 */
export function FooterGilded() {
  const mark = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mark.current
    if (!el) return
    const still = prefersReducedMotion()
    let tx = 0.5
    let ty = 0.5
    let x = 0.5
    let y = 0.5
    let lastMove = -1e9
    let raf = 0
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = (e.clientX - r.left) / r.width
      ty = (e.clientY - r.top) / r.height
      lastMove = performance.now()
    }
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (t - lastMove > 1800 && !still) {
        // idle: the light drifts slowly along the wordmark
        tx = 0.5 + Math.sin(t * 0.00035) * 0.42
        ty = 0.5 + Math.sin(t * 0.0009) * 0.25
      }
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`)
      el.style.setProperty('--my', `${(y * 100).toFixed(2)}%`)
    }
    el.addEventListener('pointermove', move)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <footer className="gfoot">
      <div className="gfoot-top">
        <div className="gfoot-emblem" aria-label="The luminaries">
          <svg className="gfoot-astro" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="98" className="ga-outer" />
            <circle cx="100" cy="100" r="90" className="ga-ticks" />
            <circle cx="100" cy="100" r="62" className="ga-inner" />
          </svg>
          <div className="gfoot-orbit">
            {RING.map((id, i) => {
              const l = byId(id)
              return (
                <a
                  key={id}
                  href="#pantheon"
                  className="gfoot-sat"
                  style={{ ['--a' as string]: `${(i / RING.length) * 360}deg` }}
                  aria-label={`${l.name}: meet the luminaries`}
                >
                  <img src={portrait(l.img, 96)} alt="" loading="lazy" />
                  <span className="gfoot-sat-name">{l.name}</span>
                </a>
              )
            })}
          </div>
          <div className="gfoot-core">
            <img src={LOGO} alt="Epic Luminaries" />
          </div>
        </div>

        <div className="gfoot-info">
          <p className="gfoot-tag">Wisdom without borders, presented with reverence.</p>
          <a href={LINKS.app} className="btn btn-primary btn-sm">
            Start a free conversation
          </a>
          <div className="gfoot-cols">
            <nav aria-label="Explore">
              <p className="mono dim">Explore</p>
              {EXPLORE.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <nav aria-label="Company">
              <p className="mono dim">Company</p>
              {COMPANY.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <nav aria-label="Legal">
              <p className="mono dim">Legal</p>
              {LEGAL.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="gfoot-mark" ref={mark} aria-hidden="true">
        <span>Epic Luminaries</span>
      </div>

      <div className="gfoot-base">
        <p>
          © {new Date().getFullYear()} Epic Luminaries. Luminaries are AI characters built from each person’s life, writings and
          era, not the real people.
        </p>
        <div className="gfoot-base-right">
          <a href={LINKS.maker} className="gfoot-powered">
            <span className="live-dot" aria-hidden="true" />
            Powered by <strong>LofiStack</strong>
          </a>
          <a href="#top" className="gfoot-top-btn" aria-label="Back to top">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
