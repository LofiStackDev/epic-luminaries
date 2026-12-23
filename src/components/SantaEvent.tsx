import { SANTA_EVENT as EV } from '../data'
import { Decode, Magnetic, Tilt, useInView } from './fx'
import '../santa-event.css'

/** Seasonal event band: invites visitors to the Talk to Santa site. */
export function SantaEvent() {
  const { ref, inView } = useInView<HTMLElement>('200px 0px 200px 0px')
  if (!EV.on) return null
  return (
    <section className={`section xmas ${inView ? 'is-in' : ''}`} id="santa" ref={ref} aria-label="Christmas special: talk to Santa">
      <div className="xmas-stage">
        <picture className="xmas-bg" aria-hidden="true">
          <source media="(max-width: 700px)" srcSet="/events/santa/pines-phone.webp" />
          <img src="/events/santa/pines.webp" alt="" loading="lazy" decoding="async" />
        </picture>
        <div className="xmas-snow" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="xmas-copy">
          <p className="kicker mono xmas-tag">
            <span className="live-dot" aria-hidden="true" />
            {EV.tag}
            <i>·</i>
            <span className="xmas-status">{EV.status}</span>
          </p>
          <Decode as="h2" className="xmas-title" text="Santa is on the line." />
          <p className="xmas-lede">{EV.lede}</p>

          <ul className="xmas-facts" aria-label="The call">
            {EV.facts.map((f) => (
              <li key={f.k}>
                <b>{f.k}</b>
                <span className="mono">{f.v}</span>
              </li>
            ))}
          </ul>

          <div className="xmas-asks">
            <p className="mono dim">Try asking</p>
            <ul>
              {EV.asks.map((q) => (
                <li key={q}>“{q}”</li>
              ))}
            </ul>
          </div>

          <div className="cta-row xmas-cta">
            <Magnetic>
              <a href={EV.url} className="btn btn-primary xmas-btn" data-cursor="Knock">
                <BellIcon />
                Knock &amp; call Santa
              </a>
            </Magnetic>
            <a href={EV.url} className="btn btn-link xmas-type">
              Rather type? Write to Santa <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="xmas-note">{EV.note}</p>
        </div>

        <div className="xmas-door">
          <Tilt className="xmas-arch" max={5}>
            <span className="xmas-glow" aria-hidden="true" />
            <span className="xmas-ring" aria-hidden="true" />
            <img
              className="xmas-santa"
              src="/events/santa/santa.webp"
              srcSet="/events/santa/santa-sm.webp 374w, /events/santa/santa.webp 748w"
              sizes="(max-width: 700px) 80vw, 460px"
              alt="Santa Claus waving hello"
              width={748}
              height={674}
              loading="lazy"
              decoding="async"
            />
            <span className="xmas-sill" aria-hidden="true" />
          </Tilt>

          <a className="xmas-caller panel" href={EV.url} aria-label="Call Santa Claus, Keeper of the Nice List">
            <span className="xmas-caller-top mono">
              <span className="xmas-bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              {EV.role}
            </span>
            <span className="lum-name xmas-name">Santa Claus</span>
            <span className="xmas-epithet">{EV.epithet}</span>
            <span className="xmas-quote">“{EV.quote}”</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 16V11a6 6 0 1 1 12 0v5l1.6 2H4.4L6 16Z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
      <path d="M12 3V2" />
    </svg>
  )
}
