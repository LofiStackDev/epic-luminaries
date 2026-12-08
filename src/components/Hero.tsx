import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { DEMO_ANSWERS, DEMO_QUESTIONS, LINKS, byId } from '../data'
import { LumenOrb } from '../three/lazy'
import { simulateListening, speak, stopAll, think, useVoice, type Mode } from '../voice'
import { Magnetic, Words } from './fx'
import { onBooted } from '../boot'
import { PlayIcon } from './Voice'

const KEY = 'hero-sample'
const STATES: { mode: Mode; label: string }[] = [
  { mode: 'idle', label: 'Idle' },
  { mode: 'listening', label: 'Listening' },
  { mode: 'thinking', label: 'Thinking' },
  { mode: 'speaking', label: 'Speaking' },
]
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function Hero() {
  const v = useVoice()
  const [preview, setPreview] = useState<Mode | null>(null)
  const [line, setLine] = useState<{ who: 'you' | 'lum'; text: string } | null>(null)
  const run = useRef(0)
  const [booted, setBooted] = useState(false)
  useEffect(() => onBooted(() => setBooted(true)), [])
  const ours = v.key === KEY
  const live: Mode = preview ?? (ours ? v.mode : 'idle')
  const busy = ours && v.mode !== 'idle'

  // a finished sample clears its caption a moment later
  useEffect(() => {
    if (!ours && line && !busy) {
      const t = setTimeout(() => setLine(null), 2500)
      return () => clearTimeout(t)
    }
  }, [ours, busy, line])

  const playSample = async () => {
    if (busy) {
      run.current++
      stopAll()
      setLine(null)
      return
    }
    const my = ++run.current
    setPreview(null)
    const tagore = byId('tagore')
    simulateListening(KEY)
    setLine({ who: 'you', text: DEMO_QUESTIONS[0] })
    await wait(2300)
    if (my !== run.current) return
    think(KEY)
    await wait(1500)
    if (my !== run.current) return
    const answer = DEMO_ANSWERS.tagore[0]
    setLine({ who: 'lum', text: answer })
    speak(KEY, answer, tagore.tts)
  }

  return (
    <section className="hero" id="top">
      <div className="hero-orb">
        <LumenOrb preview={preview} />
      </div>

      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <p className="status-pill">
            <span className="live-dot" aria-hidden="true" />
            Voice calls with 45 luminaries
          </p>
          <h1 className="display reveal" aria-label="History’s greatest minds, in conversation with you.">
            <span className="l1">
              <Words text="History’s greatest minds," on={booted} offset={2} />
            </span>{' '}
            <em>
              <Words text="in conversation with you." on={booted} offset={5} />
            </em>
          </h1>
          <p className="lede">
            Ask Tagore about courage, Einstein about wonder, Rumi about love. Each AI luminary is built from their own
            life, writings and era, and answers in their voice, by voice or text.
          </p>
          <div className="cta-row">
            <Magnetic>
              <a className="btn btn-primary" href={LINKS.app}>
                Start a free conversation
              </a>
            </Magnetic>
            <a className="btn btn-ghost" href="#demo">
              Experience a live demo
            </a>
          </div>
          <p className="fine">Free forever on Explorer. No credit card needed.</p>
        </motion.div>

        <motion.div
          className="hero-console"
          initial={{ opacity: 0, y: 16 }}
          animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
        >
          <div className="state-row" role="group" aria-label="Preview the voice states">
            {STATES.map((s) => (
              <button
                key={s.mode}
                type="button"
                className={`state-btn ${live === s.mode ? 'is-on' : ''}`}
                aria-pressed={preview === s.mode}
                onClick={() => {
                  if (busy) {
                    run.current++
                    stopAll()
                    setLine(null)
                  }
                  setPreview((p) => (p === s.mode ? null : s.mode))
                }}
              >
                <span className="state-dot" aria-hidden="true" />
                {s.label}
              </button>
            ))}
          </div>
          <div className="hero-line" aria-live="polite">
            <AnimatePresence mode="wait">
              {line ? (
                <motion.p
                  key={line.text}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`hero-line-text who-${line.who}`}
                >
                  <span className="mono">{line.who === 'you' ? 'You' : 'Tagore'}</span>
                  {line.text}
                </motion.p>
              ) : (
                <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hero-line-text hint">
                  Tap a state to preview it, or play a sample call with Tagore.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={playSample} aria-pressed={busy} data-cursor={busy ? 'Stop' : 'Play'}>
            <PlayIcon playing={busy} />
            {busy ? 'End sample' : 'Play a sample call'}
          </button>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#values" aria-label="Scroll to learn more">
        <span />
      </a>
    </section>
  )
}
