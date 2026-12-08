import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ANSWERS,
  FAQ,
  FILTERS,
  FOUNDING,
  LOGO,
  LUMINARIES,
  PLANS,
  PROMISES,
  QUESTION,
  STEPS,
  byId,
  portrait,
  shortName,
  type Category,
} from '../data'
import { stopAll, useVoice } from '../voice'
import { GoldOrb } from './GoldOrb'
import { Caption, HearButton } from './Voice'
import { Wave } from './Wave'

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
    ['#luminaries', 'Luminaries'],
    ['#hear', 'Hear the difference'],
    ['#memorials', 'Memorials'],
    ['#pricing', 'Pricing'],
  ]
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="Epic Luminaries home">
          <img src={LOGO} alt="" width="36" height="36" />
          <span>Epic Luminaries</span>
        </a>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#pricing" className="nav-signin" onClick={() => setOpen(false)}>
            Sign in
          </a>
        </nav>
        <div className="nav-right">
          <a href="#pricing" className="btn btn-gold btn-sm">
            Start free
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ---------------- One question, four minds ---------------- */
export function Minds() {
  const [sel, setSel] = useState(ANSWERS[0].id)
  const v = useVoice()
  const ans = ANSWERS.find((a) => a.id === sel)!
  const lum = byId(sel)
  const key = `minds-${sel}`
  const live = v.mode === 'speaking' && v.key === key

  return (
    <section className="section minds" id="hear">
      <div className="section-head">
        <h2>One question. Four very different minds.</h2>
        <p>
          A luminary is not a chatbot in costume. Each one reasons the way they did in life: Tagore reaches for a
          metaphor, Einstein runs a thought experiment, Marcus Aurelius audits himself. Pick one and listen.
        </p>
      </div>

      <div className="minds-grid">
        <div className="minds-left">
          <div className="bubble">
            <span className="bubble-who">You asked</span>
            <p>{QUESTION}</p>
          </div>
          <div className="minds-tabs" role="tablist" aria-label="Choose who answers">
            {ANSWERS.map((a) => {
              const l = byId(a.id)
              return (
                <button
                  key={a.id}
                  role="tab"
                  type="button"
                  aria-selected={a.id === sel}
                  className={`mind-tab ${a.id === sel ? 'is-on' : ''}`}
                  onClick={() => {
                    if (a.id !== sel) stopAll()
                    setSel(a.id)
                  }}
                >
                  <img src={portrait(l.img, 96)} alt="" loading="lazy" />
                  <span>
                    <strong>{l.name}</strong>
                    <small>{l.style[0]}</small>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="answer" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="answer-head">
                <img src={portrait(lum.img, 120)} alt="" />
                <div>
                  <p className="answer-name">{lum.name}</p>
                  <ul className="tags" aria-label="Reasoning style">
                    {lum.style.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <Caption text={ans.text} voiceKey={key} className="answer-text" />
              <div className="answer-foot">
                <HearButton lum={lum} text={ans.text} voiceKey={key} label={`Hear ${shortName(lum)} answer`} className="btn btn-gold btn-sm" />
                <Wave active={live} bars={22} className="wave-inline" />
              </div>
              <p className="source">{ans.source}. Sample answer, written in their manner.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Gallery ---------------- */
export function Gallery() {
  const [filter, setFilter] = useState<'featured' | Category>('featured')
  const v = useVoice()
  const list = filter === 'featured' ? LUMINARIES : LUMINARIES.filter((l) => l.cats.includes(filter))

  return (
    <section className="section" id="luminaries">
      <div className="section-head">
        <h2>Ask Rumi about love. Ask Curie about fear.</h2>
        <p>Every luminary has their own story, voice and way of seeing the world. Press play to hear one speak.</p>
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

      <motion.ul className="cards" layout>
        <AnimatePresence initial={false}>
          {list.map((l) => {
            const key = `card-${l.id}`
            const live = v.mode === 'speaking' && v.key === key
            return (
              <motion.li
                key={l.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className={`card ${live ? 'is-live' : ''}`}
              >
                <div className="card-media">
                  <img src={portrait(l.img, 360, 450)} alt={l.name} loading="lazy" />
                  <span className={`tier ${l.tier === 'Premium' ? 'is-premium' : ''}`}>{l.tier}</span>
                  <Wave active={live} bars={18} className="card-wave" />
                </div>
                <div className="card-body">
                  <h3>{l.name}</h3>
                  <p className="epithet">{l.epithet}</p>
                  <Caption text={`“${l.quote}”`} voiceKey={key} className="card-quote" />
                  <p className="card-voice">{l.voice}</p>
                  <div className="card-foot">
                    <HearButton lum={l} text={l.quote} voiceKey={key} label="Hear a line" />
                    <span className="speaks">{l.speaks.join(', ')}</span>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <div className="center-row">
        <a href="#pricing" className="btn btn-ghost">
          See all 45 luminaries
        </a>
      </div>
    </section>
  )
}

/* ---------------- How it works ---------------- */
const NUMERALS = ['I', 'II', 'III']
export function Steps() {
  return (
    <section className="section steps-section">
      <div className="section-head">
        <h2>From first question to daily practice.</h2>
      </div>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="numeral" aria-hidden="true">
              {NUMERALS[i]}
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------------- Memorials ---------------- */
export function Memorials() {
  return (
    <section className="section memorials" id="memorials">
      <div className="memorials-copy">
        <h2>Keep the people you have lost in the conversation.</h2>
        <p>
          A Memorial Corner holds the stories, letters and voice notes of someone you love. Add what you remember,
          invite family to add theirs, and on Sage, hear their words read back in a voice shaped by the notes you
          shared.
        </p>
        <ul className="ticks">
          <li>Private by default. You choose who can visit.</li>
          <li>Built only from what you and your family add.</li>
          <li>Delete everything, permanently, whenever you choose.</li>
        </ul>
        <a href="#pricing" className="btn btn-ghost">
          Create a memorial
        </a>
      </div>

      <div className="memorial-card" aria-label="Example memorial">
        <div className="memorial-flame" aria-hidden="true">
          <span />
        </div>
        <p className="memorial-label">Example memorial</p>
        <p className="memorial-name">Nani’s Corner</p>
        <p className="memorial-dates">1938 to 2021</p>
        <dl className="memorial-stats">
          <div>
            <dt>14</dt>
            <dd>voice notes</dd>
          </div>
          <div>
            <dt>36</dt>
            <dd>letters</dd>
          </div>
          <div>
            <dt>9</dt>
            <dd>recipes</dd>
          </div>
        </dl>
        <p className="memorial-quote">“Cook slowly, and feed whoever comes to the door.”</p>
        <p className="memorial-share">Shared with 4 family members</p>
      </div>
    </section>
  )
}

/* ---------------- Promise ---------------- */
const PROMISE_ICONS = [
  <path key="a" d="M12 3l7 3v6c0 4.4-3 8-7 9-4-1-7-4.6-7-9V6l7-3Z" />,
  <path key="b" d="M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h6" />,
  <path key="c" d="M3 12h2l2-5 3 10 3-13 3 11 2-3h3" />,
  <path key="d" d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />,
]
export function Reverence() {
  return (
    <section className="section promise" id="promise">
      <div className="section-head">
        <h2>Built with reverence.</h2>
        <p>Bringing great minds back into conversation is a responsibility. These are the rules every luminary follows.</p>
      </div>
      <ul className="promise-grid">
        {PROMISES.map((p, i) => (
          <li key={p.title}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {PROMISE_ICONS[i]}
            </svg>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------------- Pricing ---------------- */
export function Pricing() {
  const [yearly, setYearly] = useState(false)
  const price = (m: number) => (yearly ? Math.round(m * 0.8 * 100) / 100 : m)
  return (
    <section className="section" id="pricing">
      <div className="section-head">
        <h2>Free to begin. Less than a coffee a month to go further.</h2>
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
            {p.popular && <span className="plan-flag">Most popular</span>}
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
            <p className="plan-bill">{p.monthly === 0 ? 'No card needed' : yearly ? 'Billed yearly' : 'Billed monthly'}</p>
            <ul className="plan-features">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href="#top" className={`btn ${p.popular ? 'btn-gold' : 'btn-ghost'} btn-block`}>
              {p.cta}
            </a>
          </li>
        ))}
      </ul>

      <div className="founding">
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
          <a href="#top" className="btn btn-gold">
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
      <div className="section-head">
        <h2>Before you begin.</h2>
      </div>
      <div className="faq-list">
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Final call ---------------- */
export function FinalCall() {
  return (
    <section className="final">
      <div className="final-orb">
        <GoldOrb />
        <img src={LOGO} alt="" />
      </div>
      <h2>Who will you call first?</h2>
      <p>Free forever on Explorer. No credit card needed.</p>
      <div className="cta-row center">
        <a href="#top" className="btn btn-gold">
          Start a free conversation
        </a>
        <a href="#pricing" className="btn btn-ghost">
          Compare plans
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#top" className="brand">
          <img src={LOGO} alt="" width="30" height="30" />
          <span>Epic Luminaries</span>
        </a>
        <nav aria-label="Footer">
          <a href="#luminaries">Luminaries</a>
          <a href="#memorials">Memorials</a>
          <a href="#promise">Our promise</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <p className="footer-note">
          Luminaries are AI interpretations based on public writings and historical record. They are not the real people
          and do not speak for any faith or institution.
        </p>
        <p className="footer-copy">© {new Date().getFullYear()} Epic Luminaries</p>
      </div>
    </footer>
  )
}
