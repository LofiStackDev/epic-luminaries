import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import {
  CAPABILITIES,
  CONVERSATION,
  FAQ,
  FLOW,
  FOUNDING,
  LINKS,
  LOGO,
  LUMINARIES,
  PLANS,
  PROMISES,
  VALUES,
  byId,
  portrait,
} from '../data'
import { THEME } from '../theme'
import { LumenOrb } from '../three/lazy'
import { Counter, Decode, Magnetic, Tilt, useInView, useSpotlight } from './fx'
import { Caption, HearButton } from './Voice'

/* ---------------- Nav ---------------- */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const links = [
    ['#demo', 'Live demo'],
    ['#how', 'How it works'],
    ['#pantheon', 'Luminaries'],
    ['#memorials', 'Memorials'],
    ['#pricing', 'Pricing'],
  ]
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="Epic Luminaries home">
          <img src={LOGO} alt="" width="34" height="34" />
          <span>Epic Luminaries</span>
        </a>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={LINKS.signIn} className="nav-signin">
            Sign in
          </a>
        </nav>
        <div className="nav-right">
          <a href={LINKS.app} className="btn btn-primary btn-sm nav-cta">
            Start free
          </a>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ---------------- Values strip ---------------- */
export function Values() {
  const names = LUMINARIES.map((l) => l.name)
  return (
    <section className="values" id="values" aria-label="At a glance">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...names, ...names].map((n, i) => (
            <span key={i}>
              {n}
              <i />
            </span>
          ))}
        </div>
      </div>
      <dl className="values-grid">
        {VALUES.map((v) => (
          <div key={v.v}>
            <dt>{/^\d+$/.test(v.k) ? <Counter to={Number(v.k)} /> : v.k}</dt>
            <dd>{v.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ---------------- How it works ---------------- */
const FLOW_ICONS = [
  <path key="0" d="M12 3v11M8 10a4 4 0 0 0 8 0M6 11a6 6 0 0 0 12 0M12 17v4" />,
  <path key="1" d="M3 12h3l2-5 3 10 3-13 3 11 2-3h2" />,
  <path key="2" d="M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h5" />,
  <path key="3" d="M4 9v6M8 6v12M12 3v18M16 7v10M20 10v4" />,
  <path key="4" d="M12 7v5l3 2M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />,
]
export function Flow() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(-1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(FLOW.length - 1, Math.floor(p * FLOW.length * 1.02) - (p <= 0 ? 1 : 0))))

  return (
    <section className="section flow" id="how">
      <div className="section-head">
        <p className="kicker mono">How it works</p>
        <Decode text="From your question to their voice." />
        <p>Every conversation moves through the same five steps, whether you speak or type.</p>
      </div>
      <div className="flow-track" ref={ref}>
        <div className="flow-line" aria-hidden="true">
          <motion.span className="flow-line-fill" style={{ scaleX: progress }} />
          <span className="flow-pulse" />
        </div>
        <ol className="flow-steps">
          {FLOW.map((s, i) => (
            <li key={s.title} className={i <= active ? 'is-on' : ''}>
              <span className="flow-node" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {FLOW_ICONS[i]}
                </svg>
              </span>
              <span className="mono flow-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Capabilities ---------------- */
function CapVisual({ k }: { k: string }) {
  switch (k) {
    case 'voice':
      return (
        <div className="cv-voice" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${(i % 9) * -0.13}s`, ['--h' as string]: `${30 + ((i * 37) % 70)}%` }} />
          ))}
        </div>
      )
    case 'text':
      return (
        <div className="cv-text" aria-hidden="true">
          <span className="b1" />
          <span className="b2" />
          <span className="b3">
            <i />
            <i />
            <i />
          </span>
        </div>
      )
    case 'lang':
      return (
        <div className="cv-lang" aria-hidden="true">
          <span className="cv-seven">7</span>
          <span className="orbit">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} style={{ transform: `rotate(${i * (360 / 7)}deg) translateX(46px)` }} />
            ))}
          </span>
        </div>
      )
    case 'memory':
      return (
        <div className="cv-memory" aria-hidden="true">
          {['Mon', 'Thu', 'Sun'].map((d, i) => (
            <span key={d} style={{ animationDelay: `${i * 0.6}s` }}>
              <i />
              {d}
            </span>
          ))}
        </div>
      )
    case 'memorial':
      return (
        <div className="cv-flame" aria-hidden="true">
          <span />
        </div>
      )
    default:
      return (
        <div className="cv-lock" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="5" y="10" width="14" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
          </svg>
          <span className="cipher mono">a9f3 c1e7 52bd 0f84</span>
        </div>
      )
  }
}

function CapCard({ c }: { c: (typeof CAPABILITIES)[number] }) {
  const ref = useSpotlight<HTMLLIElement>()
  return (
    <li ref={ref} className={`cap cap-${c.key}`}>
      <CapVisual k={c.key} />
      <h3>{c.title}</h3>
      <p>{c.body}</p>
    </li>
  )
}

export function Capabilities() {
  return (
    <section className="section caps" id="capabilities">
      <div className="section-head">
        <p className="kicker mono">What you can do</p>
        <Decode text="Built for real conversations." />
        <p>Talk, read, remember and keep the people you love close. Everything an Epic Luminaries account includes.</p>
      </div>
      <ul className="bento">
        {CAPABILITIES.map((c) => (
          <CapCard key={c.key} c={c} />
        ))}
      </ul>
    </section>
  )
}

/* ---------------- A conversation ---------------- */
export function Conversation() {
  const lum = byId(CONVERSATION.id)
  const { ref, inView } = useInView<HTMLDivElement>('0px 0px -25% 0px')
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (!inView) return
    let alive = true
    const timers: number[] = []
    const play = (i: number) => {
      if (!alive || i >= CONVERSATION.turns.length) return
      const t = CONVERSATION.turns[i]
      setTyping(t.who === 'lum')
      timers.push(
        window.setTimeout(
          () => {
            if (!alive) return
            setTyping(false)
            setShown(i + 1)
            timers.push(window.setTimeout(() => play(i + 1), t.who === 'lum' ? 2400 : 900))
          },
          t.who === 'lum' ? 1600 : 500,
        ),
      )
    }
    setShown(0)
    play(0)
    return () => {
      alive = false
      timers.forEach(clearTimeout)
    }
  }, [inView, round])

  return (
    <section className="section convo">
      <div className="convo-grid">
        <div className="convo-copy">
          <p className="kicker mono">A conversation</p>
          <Decode text="Ask Rumi about love." />
          <p>
            Luminaries do not recite quotes. They answer you, in the images and rhythm of their own work, and follow the
            conversation where you take it.
          </p>
          <Tilt className="convo-portrait" max={8}>
            <img src={portrait(lum.img, 520, 640)} alt={`${lum.name}, ${lum.epithet}`} loading="lazy" />
            <span className="glare" aria-hidden="true" />
            <span className="convo-portrait-name">
              <span className="lum-name">{lum.name}</span>
              <span className="mono dim">{lum.epithet}</span>
            </span>
          </Tilt>
        </div>

        <div className="chat panel" ref={ref}>
          <div className="chat-head">
            <img src={portrait(lum.img, 80)} alt="" />
            <div>
              <p className="lum-name sm">{lum.name}</p>
              <p className="mono dim">{typing ? 'Thinking' : shown >= CONVERSATION.turns.length ? 'Waiting for you' : 'On a call'}</p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRound((r) => r + 1)}>
              Replay
            </button>
          </div>
          <div className="chat-body" aria-live="polite">
            <AnimatePresence initial={false}>
              {CONVERSATION.turns.slice(0, shown).map((t, i) => (
                <motion.div
                  key={`${round}-${i}`}
                  className={`bubble ${t.who === 'you' ? 'you' : 'lum'}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mono">{t.who === 'you' ? 'You' : 'Rumi'}</span>
                  {t.who === 'lum' ? (
                    <>
                      <Caption text={t.text} voiceKey={`convo-${i}`} />
                      <HearButton lum={lum} text={t.text} voiceKey={`convo-${i}`} label="Listen" className="btn btn-link btn-xs" />
                    </>
                  ) : (
                    <p>{t.text}</p>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <div className="bubble lum thinking">
                <span className="dots" aria-label="Rumi is thinking">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
          </div>
          <p className="micro">Sample conversation, written in Rumi’s manner.</p>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Principles ---------------- */
const PRINCIPLE_ICONS = [
  <path key="a" d="M12 3v18M5 8h14M7 8l-3 7h6zM17 8l-3 7h6z" />,
  <path key="b" d="M4 19l7-7M14 4l6 6-8 8-6-6zM15 9l-6 6" />,
  <path key="c" d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM9 10h.01M15 10h.01M9 15c1.5 1 4.5 1 6 0" />,
  <path key="d" d="M12 3l7 3v6c0 4.4-3 8-7 9-4-1-7-4.6-7-9V6l7-3Z" />,
]
export function Principles() {
  return (
    <section className="section principles" id="principles">
      <div className="principles-grid">
        <div className="principles-head">
          <p className="kicker mono">Our principles</p>
          <Decode text="Built with reverence." />
          <p>Bringing great minds back into conversation is a responsibility. These rules shape every luminary.</p>
        </div>
        <ul className="principle-list">
          {PROMISES.map((p, i) => (
            <li key={p.title}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {PRINCIPLE_ICONS[i]}
              </svg>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Memorial Corner ---------------- */
export function Memorial() {
  return (
    <section className="section memorial" id="memorials">
      <div className="memorial-grid">
        <Tilt className="memorial-card panel" max={6}>
          <span className="glare" aria-hidden="true" />
          <div className="cv-flame lg" aria-hidden="true">
            <span />
          </div>
          <p className="mono dim">Example memorial</p>
          <p className="memorial-name">Nani’s Corner</p>
          <ul className="memorial-parts">
            <li>
              <span className="mono">Photo</span>1
            </li>
            <li>
              <span className="mono">Memories</span>24
            </li>
            <li>
              <span className="mono">Voice notes</span>6
            </li>
          </ul>
          <p className="memorial-quote">“Cook slowly, and feed whoever comes to the door.”</p>
          <p className="mono dim">Private to your account, encrypted</p>
        </Tilt>
        <div className="memorial-copy">
          <p className="kicker mono">Memorial Corner</p>
          <Decode text="Keep the voices you miss a little closer." />
          <p>
            Create a private memorial of someone you have lost from a photo, a few memories and, if you like, voice
            recordings. Sage adds voice memorials and room for up to five souls.
          </p>
          <ul className="ticks">
            <li>Private to your account and encrypted.</li>
            <li>Delete it at any time.</li>
            <li>A way to remember, not a replacement for the person or for grief support.</li>
          </ul>
          <a href={LINKS.app} className="btn btn-ghost">
            Create a memorial
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Pricing ---------------- */
export function Pricing() {
  const [yearly, setYearly] = useState(false)
  const price = (m: number) => (yearly ? Math.round(m * 0.8 * 100) / 100 : m)
  return (
    <section className="section" id="pricing">
      <div className="section-head center">
        <p className="kicker mono">Pricing</p>
        <Decode text="Free to begin. Less than a coffee to go further." />
      </div>
      <div className="billing" role="group" aria-label="Billing period">
        <button type="button" className={!yearly ? 'is-on' : ''} aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" className={yearly ? 'is-on' : ''} aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly, save 20%
        </button>
      </div>
      <ul className="plans">
        {PLANS.map((p) => (
          <li key={p.name} className={`plan ${p.popular ? 'is-popular' : ''}`}>
            {p.popular && <span className="plan-flag">Voice starts here</span>}
            <h3>{p.name}</h3>
            <p className="plan-blurb">{p.blurb}</p>
            <p className="plan-price">
              {p.monthly === 0 ? (
                'Free'
              ) : (
                <>
                  ${price(p.monthly!).toFixed(2)}
                  <small>/mo</small>
                </>
              )}
            </p>
            <p className="plan-bill">{p.monthly === 0 ? 'Forever, no card needed' : yearly ? 'Billed yearly' : 'Billed monthly'}</p>
            <ul className="plan-features">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href={p.href} className={`btn ${p.popular ? 'btn-primary' : 'btn-ghost'} btn-block`}>
              {p.cta}
            </a>
          </li>
        ))}
      </ul>
      <div className="founding panel">
        <div>
          <h3>{FOUNDING.name}</h3>
          <p>{FOUNDING.blurb}</p>
        </div>
        <ul className="founding-features">
          {FOUNDING.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="founding-buy">
          <p className="plan-price">
            ${FOUNDING.once}
            <small> once</small>
          </p>
          <a href={FOUNDING.href} className="btn btn-primary">
            {FOUNDING.cta}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="faq-grid">
        <div className="section-head">
          <p className="kicker mono">FAQ</p>
          <Decode text="Before you begin." />
          <p>
            Still need help? Read the <a href={LINKS.help}>help page</a> or reach the team through{' '}
            <a href={LINKS.maker}>LofiStack</a>.
          </p>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q}>
              <summary>
                <span className="mono faq-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-q">{f.q}</span>
                <span className="faq-sign" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Final call ---------------- */
export function FinalCall() {
  const { ref, inView } = useInView<HTMLDivElement>('200px 0px 200px 0px')
  return (
    <section className="final" ref={ref}>
      <div className="final-orb">{inView && <LumenOrb quality="low" />}</div>
      <div className="final-copy">
        <Decode as="h2" className="display-sm" text="Who will you call first?" />
        <p>Free forever on Explorer. No credit card needed.</p>
        <div className="cta-row center">
          <Magnetic>
            <a href={LINKS.app} className="btn btn-primary">
              Start a free conversation
            </a>
          </Magnetic>
          <a href="#pricing" className="btn btn-ghost">
            Compare plans
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */
export function Footer() {
  const other = THEME === 'aurora' ? { href: 'https://epic-luminaries.vercel.app', label: 'Gilded' } : { href: 'https://epic-luminaries-aurora.vercel.app', label: 'Aurora' }
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand">
            <img src={LOGO} alt="" width="32" height="32" />
            <span>Epic Luminaries</span>
          </a>
          <p>Wisdom without borders, presented with reverence.</p>
          <p className="footer-maker">
            A product of <a href={LINKS.maker}>LofiStack</a>
          </p>
        </div>
        <nav aria-label="Explore">
          <p className="mono dim">Explore</p>
          <a href="#demo">Live demo</a>
          <a href="#pantheon">Luminaries</a>
          <a href="#memorials">Memorials</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <nav aria-label="Company">
          <p className="mono dim">Company</p>
          <a href={LINKS.about}>About</a>
          <a href={LINKS.help}>Help</a>
          <a href={LINKS.signIn}>Sign in</a>
        </nav>
        <nav aria-label="Legal">
          <p className="mono dim">Legal</p>
          <a href={LINKS.privacy}>Privacy</a>
          <a href={LINKS.terms}>Terms</a>
          <a href={LINKS.refund}>Refund policy</a>
        </nav>
      </div>
      <div className="footer-base">
        <p>Luminaries are AI characters built from each person’s life, writings and era. They are not the real people.</p>
        <p>
          © {new Date().getFullYear()} Epic Luminaries. All rights reserved. <a href={other.href}>View the {other.label} edition</a>
        </p>
      </div>
    </footer>
  )
}
