import { useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FILTERS, LINKS, LUMINARIES, META, portrait, shortName, type FilterKey, type Luminary } from '../data'
import { ROSTER, type RosterEntry } from '../roster'
import { prefersReducedMotion, stopAll, useVoice } from '../voice'
import { Decode } from './fx'
import { Caption, HearButton } from './Voice'
import { Wave } from './Wave'

const mod = (a: number, n: number) => ((a % n) + n) % n
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-')

type Card = RosterEntry & { id: string; lum?: Luminary }
const CARDS: Card[] = ROSTER.map((r) => {
  const lum = LUMINARIES.find((l) => l.name === r.name)
  return { ...r, id: lum?.id ?? slug(r.name), lum }
})
const FEATURED: Card[] = LUMINARIES.map((l) => CARDS.find((c) => c.lum === l)!)
const CAT_LABEL: Record<string, string> = { spiritual: 'Spiritual', science: 'Science', arts: 'Arts', leadership: 'Leadership' }

export function Pantheon() {
  const [filter, setFilter] = useState<FilterKey>('featured')
  const list = useMemo(() => (filter === 'featured' ? FEATURED : filter === 'all' ? CARDS : CARDS.filter((c) => c.cats.includes(filter))), [filter])
  const n = list.length
  const wrap = n >= 7
  const [active, setActive] = useState(0)
  const [cardW, setCardW] = useState(230)
  const ring = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const pos = useRef(0)
  const target = useRef(0)
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null)
  const lastInput = useRef(0)
  const hovering = useRef(false)
  const section = useRef<HTMLElement>(null)
  const v = useVoice()

  const step = 360 / (wrap ? n : 7)
  const gap = cardW * 0.14
  const R = (cardW + gap) / (2 * Math.tan(Math.PI / (wrap ? n : 7)))

  useEffect(() => {
    const mq = matchMedia('(max-width: 640px)')
    const set = () => setCardW(mq.matches ? 168 : 230)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])

  useEffect(() => {
    pos.current = target.current = 0
    setActive(0)
  }, [filter])

  const goTo = (i: number) => {
    lastInput.current = performance.now()
    if (!wrap) target.current = Math.max(0, Math.min(n - 1, i))
    else target.current = i + n * Math.round((pos.current - i) / n)
  }
  const nudge = (d: number) => {
    lastInput.current = performance.now()
    target.current = wrap ? Math.round(target.current) + d : Math.max(0, Math.min(n - 1, Math.round(target.current) + d))
  }

  useEffect(() => {
    const still = prefersReducedMotion()
    let raf = 0
    let shown = -1
    let last = performance.now()
    let onScreen = true
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { rootMargin: '200px 0px' })
    if (section.current) io.observe(section.current)
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.1, (t - last) / 1000)
      last = t
      if (!onScreen) return
      if (!drag.current) {
        // drift to the next mind when nobody is steering and nothing is playing
        if (!still && wrap && t - lastInput.current > 5200 && !hovering.current) {
          lastInput.current = t
          if (pos.current === target.current || Math.abs(pos.current - target.current) < 0.01) target.current += 1
        }
        // time-based easing: same feel at any frame rate
        pos.current += (target.current - pos.current) * (still ? 1 : 1 - Math.exp(-dt * 4.6))
      }
      const p = pos.current
      if (ring.current) ring.current.style.transform = `translateZ(${-R}px) rotateY(${-p * step}deg)`
      cards.current.forEach((c, i) => {
        if (!c) return
        let diff = i - p
        if (wrap) diff = diff - n * Math.round(diff / n)
        const ang = (diff * step * Math.PI) / 180
        const front = Math.max(0, Math.cos(ang))
        c.style.opacity = String(0.12 + 0.88 * Math.pow(front, 1.6))
        c.style.filter = `brightness(${0.45 + 0.55 * front}) saturate(${0.6 + 0.4 * front})`
        c.style.pointerEvents = front > 0.2 ? 'auto' : 'none'
      })
      const a = wrap ? mod(Math.round(p), n) : Math.max(0, Math.min(n - 1, Math.round(p)))
      if (a !== shown) {
        shown = a
        setActive(a)
      }
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [n, R, step, wrap])

  // stop a card's voice when it leaves the front
  useEffect(() => {
    if (v.mode === 'speaking' && v.key?.startsWith('pan-') && v.key !== `pan-${list[active]?.id}`) stopAll()
  }, [active, list, v.key, v.mode])

  const onDown = (e: RPointerEvent) => {
    drag.current = { x: e.clientX, p: pos.current, moved: false }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: RPointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    let p = d.p - dx / (cardW + gap)
    if (!wrap) p = Math.max(-0.4, Math.min(n - 0.6, p))
    pos.current = p
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    lastInput.current = performance.now()
    target.current = wrap ? Math.round(pos.current) : Math.max(0, Math.min(n - 1, Math.round(pos.current)))
    if (d?.moved) {
      // swallow the click that follows a drag
      const stop = (ev: Event) => {
        ev.stopPropagation()
        ev.preventDefault()
      }
      window.addEventListener('click', stop, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 50)
    }
  }

  const card = list[active] ?? list[0]
  const key = `pan-${card.id}`
  const live = v.mode === 'speaking' && v.key === key

  return (
    <section
      className="section pantheon"
      id="pantheon"
      ref={section}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <div className="section-head">
        <p className="kicker mono">The pantheon</p>
        <Decode text="Find the mind you need." />
        <p>All 45 saints, scientists, poets and leaders from across 2,500 years. Drag the ring or use your arrow keys, and filter by what you want to explore.</p>
      </div>

      <div className="filters" role="group" aria-label="Filter luminaries">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`chip ${filter === f.key ? 'is-on' : ''}`}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div
        className="ring-stage"
        data-cursor="Drag"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Luminaries"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nudge(1)
          if (e.key === 'ArrowLeft') nudge(-1)
        }}
        style={{ ['--card-w' as string]: `${cardW}px` }}
      >
        <div className="ring-3d" ref={ring}>
          {list.map((l, i) => (
            <button
              key={`${filter}-${l.id}`}
              ref={(el) => {
                cards.current[i] = el
              }}
              type="button"
              className={`holo-card ${i === active ? 'is-front' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(${R}px)` }}
              onClick={() => goTo(i)}
              aria-label={`${l.name}, ${l.epithet}`}
              tabIndex={-1}
            >
              <img src={portrait(l.img, 300, 400)} alt="" draggable={false} loading="lazy" />
              <span className="holo-card-scan" aria-hidden="true" />
              <span className="holo-card-meta">
                <span className="mono">L-{String(i + 1).padStart(2, '0')}</span>
                <span className={`tier ${l.tier === 'Premium' ? 'is-premium' : ''}`}>{l.tier}</span>
              </span>
              <span className="holo-card-name">{l.name}</span>
            </button>
          ))}
        </div>
        <div className="ring-floor" aria-hidden="true" />
      </div>

      <div className="ring-controls">
        <button type="button" className="icon-btn" onClick={() => nudge(-1)} aria-label="Previous luminary">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <span className="mono dim">
          {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button type="button" className="icon-btn" onClick={() => nudge(1)} aria-label="Next luminary">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={card.id}
          className="dossier panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          <div className="dossier-id">
            <p className="lum-name">{card.name}</p>
            <p className="epithet">{card.epithet}</p>
            {card.lum && <p className="mono dim">{META[card.lum.id].era}</p>}
          </div>
          <div className="dossier-quote">
            {card.lum ? (
              <>
                <Caption text={`“${card.lum.quote}”`} voiceKey={key} />
                <div className="dossier-play">
                  <HearButton lum={card.lum} text={card.lum.quote} voiceKey={key} label={`Hear ${shortName(card.lum)}`} className="btn btn-primary btn-sm" />
                  <Wave active={live} bars={20} className="wave-inline" />
                </div>
              </>
            ) : (
              <>
                <p className="caption">Put your own questions to {card.name}, by voice or text.</p>
                <div className="dossier-play">
                  <a href={LINKS.app} className="btn btn-primary btn-sm">
                    Start a conversation
                  </a>
                </div>
              </>
            )}
          </div>
          <dl className="dossier-facts">
            <div>
              <dt className="mono">Plan</dt>
              <dd>{card.tier === 'Premium' ? 'Premium luminary' : 'Free to talk with'}</dd>
            </div>
            {card.cats.length > 0 && (
              <div>
                <dt className="mono">Category</dt>
                <dd>{card.cats.map((c) => CAT_LABEL[c]).join(', ')}</dd>
              </div>
            )}
            {card.lum && (
              <div>
                <dt className="mono">Known for</dt>
                <dd>{META[card.lum.id].corpus}</dd>
              </div>
            )}
          </dl>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
