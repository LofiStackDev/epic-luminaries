import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RING, byId, portrait, shortName } from '../data'
import { listen, prefersReducedMotion, speak, stopAll, useVoice } from '../voice'
import { GoldOrb } from './GoldOrb'
import { Caption, MicIcon, PlayIcon } from './Voice'
import { Wave } from './Wave'

const TICKS = Array.from({ length: 120 }, (_, i) => i)

export function Hero() {
  const [selId, setSelId] = useState('tagore')
  const [touched, setTouched] = useState(false)
  const [micNote, setMicNote] = useState<string | null>(null)
  const v = useVoice()
  const lum = byId(selId)
  const key = `hero-${lum.id}`
  const speaking = v.mode === 'speaking' && v.key === key
  const listening = v.mode === 'listening' && v.key === key
  const firstName = shortName(lum)

  // Drift through the ring until the visitor takes over.
  useEffect(() => {
    if (touched || v.mode !== 'idle' || prefersReducedMotion()) return
    const t = window.setTimeout(() => {
      setSelId((id) => RING[(RING.indexOf(id) + 1) % RING.length])
    }, 6500)
    return () => window.clearTimeout(t)
  }, [selId, touched, v.mode])

  const choose = (id: string) => {
    setTouched(true)
    setMicNote(null)
    if (id !== selId) stopAll()
    setSelId(id)
  }

  const onHear = () => {
    setTouched(true)
    setMicNote(null)
    if (speaking) stopAll()
    else speak(key, lum.quote, lum.tts)
  }

  const onTalk = async () => {
    setTouched(true)
    if (listening) {
      stopAll()
      setMicNote(null)
      return
    }
    setMicNote('Allow your microphone so the orb can hear you. Nothing is recorded.')
    const ok = await listen(key)
    setMicNote(
      ok
        ? `Say hello to ${firstName}. Full voice calls begin once you sign up.`
        : 'Microphone is off. You can still type to any luminary after signing up.',
    )
  }

  const status = speaking ? 'Speaking' : listening ? 'Listening' : 'On the line'

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="pill-note">
          <span className="live-dot" aria-hidden="true" />
          Voice calls now open in 7 languages
        </p>
        <h1>History's greatest minds, now taking your call.</h1>
        <p className="lede">
          Talk with 45 saints, scientists, poets and leaders. Each one answers in their own voice, cadence and way of
          thinking, by voice or by text.
        </p>
        <div className="cta-row">
          <a className="btn btn-gold" href="#pricing">
            Start a free conversation
          </a>
          <a className="btn btn-ghost" href="#luminaries">
            Meet the luminaries
          </a>
        </div>
        <p className="fine">No credit card. 5 free conversations every month.</p>
        <dl className="facts">
          <div>
            <dt>45</dt>
            <dd>luminaries</dd>
          </div>
          <div>
            <dt>7</dt>
            <dd>languages</dd>
          </div>
          <div>
            <dt>Voice</dt>
            <dd>or text, your choice</dd>
          </div>
          <div>
            <dt>Memory</dt>
            <dd>across every call</dd>
          </div>
        </dl>
      </div>

      <div className="astro-wrap">
        <div className="astro">
          <svg className="astro-lines" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="49.5" className="ln-soft" />
            <g className="spin-slow">
              {TICKS.map((i) => {
                const a = (i / TICKS.length) * Math.PI * 2
                const long = i % 10 === 0
                const r1 = long ? 46.2 : 47.4
                return (
                  <line
                    key={i}
                    x1={50 + Math.cos(a) * r1}
                    y1={50 + Math.sin(a) * r1}
                    x2={50 + Math.cos(a) * 48.6}
                    y2={50 + Math.sin(a) * 48.6}
                    className={long ? 'ln' : 'ln-soft'}
                  />
                )
              })}
            </g>
            <circle cx="50" cy="50" r="43" className="ln-dash spin-rev" />
            <circle cx="50" cy="50" r="33" className="ln-soft" />
          </svg>

          <div className="astro-core">
            <GoldOrb className="astro-orb" />
            <div className="core-portrait">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={lum.id}
                  src={portrait(lum.img, 420)}
                  alt={lum.name}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>
          </div>

          <ul className="ring" aria-label="Choose a luminary">
            {RING.map((id, i) => {
              const l = byId(id)
              const a = (-90 + i * (360 / RING.length)) * (Math.PI / 180)
              return (
                <li key={id} style={{ left: `${50 + Math.cos(a) * 43}%`, top: `${50 + Math.sin(a) * 43}%` }}>
                  <button
                    type="button"
                    className={`ring-btn ${id === selId ? 'is-on' : ''}`}
                    aria-pressed={id === selId}
                    aria-label={l.name}
                    onClick={() => choose(id)}
                  >
                    <img src={portrait(l.img, 140)} alt="" loading="lazy" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="call-card" aria-live="polite">
          <div className="call-head">
            <div>
              <p className="call-name">{lum.name}</p>
              <p className="call-sub">{lum.voice}</p>
            </div>
            <span className={`status ${speaking || listening ? 'is-live' : ''}`}>
              <span className="live-dot" aria-hidden="true" />
              {status}
            </span>
          </div>
          <Wave active={speaking || listening} bars={34} />
          {micNote && listening ? (
            <p className="caption mic-note">{micNote}</p>
          ) : (
            <Caption text={`“${lum.quote}”`} voiceKey={key} />
          )}
          {micNote && !listening && <p className="micro">{micNote}</p>}
          <div className="call-actions">
            <button type="button" className="btn btn-gold btn-sm" onClick={onHear} aria-pressed={speaking}>
              <PlayIcon playing={speaking} />
              {speaking ? 'Stop' : `Hear ${firstName}`}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onTalk} aria-pressed={listening}>
              <MicIcon />
              {listening ? 'Hang up' : `Talk to ${firstName}`}
            </button>
          </div>
          <p className="micro">
            {lum.provenance === 'archival'
              ? 'AI voice modelled on surviving recordings.'
              : 'AI voice imagined from historical accounts. No recordings survive.'}
          </p>
        </div>
      </div>
    </section>
  )
}
