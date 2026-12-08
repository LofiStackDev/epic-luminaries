import { motion } from 'motion/react'
import { LIFESPAN, LINKS, META, portrait, shortName, type Category, type Luminary } from '../data'
import { ROSTER } from '../roster'
import { speak, stopAll, useVoice } from '../voice'
import { Tilt } from './fx'
import { Caption, PlayIcon } from './Voice'
import { Wave } from './Wave'

type CardLike = { id: string; name: string; epithet: string; img: string; tier: 'Free' | 'Premium'; cats: Category[]; lum?: Luminary }

const CAT_LABEL: Record<string, string> = { spiritual: 'Spiritual', science: 'Science', arts: 'Arts', leadership: 'Leadership' }

// the pantheon spans roughly 600 BCE to today
const T0 = -600
const T1 = 2025
const pct = (y: number) => ((y - T0) / (T1 - T0)) * 100
const TICKS = [
  { y: -500, label: '500 BCE' },
  { y: 0, label: '1 CE' },
  { y: 500, label: '500' },
  { y: 1000, label: '1000' },
  { y: 1500, label: '1500' },
  { y: 2000, label: 'Today' },
]

/** The luminary "codex": portrait seal, inscription, voice capsule and a 2,500-year lifeline. */
export function Dossier({ card }: { card: CardLike }) {
  const v = useVoice()
  const lum = card.lum
  const key = `pan-${card.id}`
  const live = v.mode === 'speaking' && v.key === key
  const no = ROSTER.findIndex((r) => r.name === card.name) + 1
  const span = lum ? LIFESPAN[lum.id] : undefined

  return (
    <motion.article
      key={card.id}
      className={`codex ${live ? 'is-live' : ''}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${card.name}, ${card.epithet}`}
    >
      <span className="codex-ambient" style={{ backgroundImage: `url(${portrait(card.img, 400)})` }} aria-hidden="true" />
      <span className="hud-corner tl" aria-hidden="true" />
      <span className="hud-corner tr" aria-hidden="true" />
      <span className="hud-corner bl" aria-hidden="true" />
      <span className="hud-corner br" aria-hidden="true" />

      <Tilt className="codex-seal" max={10}>
        <svg className="codex-seal-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="97" className="cs-outer" />
          <circle cx="100" cy="100" r="90" className="cs-ticks" />
          <circle cx="100" cy="100" r="97" className="cs-arc" />
        </svg>
        <div className="codex-seal-img">
          <img src={portrait(card.img, 320)} alt={card.name} />
          <span className="codex-seal-scan" aria-hidden="true" />
        </div>
        <span className="codex-no mono">
          L-{String(no).padStart(2, '0')} <i>/ {ROSTER.length}</i>
        </span>
      </Tilt>

      <div className="codex-body">
        <ul className="codex-chips" aria-label="Details">
          {card.cats.map((c) => (
            <li key={c}>{CAT_LABEL[c]}</li>
          ))}
          <li className={card.tier === 'Premium' ? 'is-premium' : 'is-free'}>{card.tier === 'Premium' ? 'Premium' : 'Free to talk with'}</li>
        </ul>
        <h3 className="codex-name">{card.name}</h3>
        <p className="codex-epithet">{card.epithet}</p>

        {lum ? (
          <>
            <blockquote className="codex-quote">
              <span className="codex-qmark" aria-hidden="true">
                “
              </span>
              <Caption text={lum.quote} voiceKey={key} />
            </blockquote>
            <div className="codex-voice">
              <button
                type="button"
                className={`codex-play ${live ? 'is-live' : ''}`}
                aria-pressed={live}
                data-cursor={live ? 'Stop' : 'Listen'}
                aria-label={live ? 'Stop' : `Hear ${shortName(lum)}`}
                onClick={() => (live ? stopAll() : speak(key, lum.quote, lum.tts))}
              >
                <span className="codex-play-ring" aria-hidden="true" />
                <PlayIcon playing={live} />
              </button>
              <div className="codex-voice-meta">
                <span className="mono">{live ? 'Speaking' : `Hear ${shortName(lum)}`}</span>
                <Wave active={live} bars={30} className="codex-wave" />
              </div>
            </div>
          </>
        ) : (
          <div className="codex-voice">
            <p className="codex-invite">Put your own questions to {card.name}, by voice or text.</p>
            <a href={LINKS.app} className="btn btn-primary btn-sm">
              Start a conversation
            </a>
          </div>
        )}
      </div>

      <div className="codex-foot">
        {span ? (
          <div className="lifeline" aria-label={`Lived ${META[lum!.id].era}`}>
            <div className="lifeline-track">
              {TICKS.map((t) => (
                <span key={t.y} className="lifeline-tick" style={{ left: `${pct(t.y)}%` }}>
                  <i className="mono">{t.label}</i>
                </span>
              ))}
              <span
                className={`lifeline-span ${span.approx ? 'is-approx' : ''}`}
                style={{ left: `${pct(span.from)}%`, width: `max(10px, ${pct(span.to) - pct(span.from)}%)` }}
              />
              <span className="lifeline-label mono" style={{ left: `clamp(60px, ${pct((span.from + span.to) / 2)}%, calc(100% - 60px))` }}>
                {META[lum!.id].era}
              </span>
            </div>
          </div>
        ) : (
          <p className="codex-pantheon mono">One of {ROSTER.length} luminaries across 2,500 years</p>
        )}
        {lum && (
          <dl className="codex-known">
            <dt className="mono">Known for</dt>
            <dd>{META[lum.id].corpus}</dd>
          </dl>
        )}
      </div>
    </motion.article>
  )
}
