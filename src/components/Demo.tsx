import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { DEMO_ANSWERS, DEMO_IDS, DEMO_QUESTIONS, META, byId, portrait, shortName } from '../data'
import { HoloPortrait, preloadPortraits } from '../three/lazy'
import { listen, simulateListening, speak, stopAll, think, useVoice, type Mode } from '../voice'
import { Decode, useInView } from './fx'
import { Caption, MicIcon, PlayIcon } from './Voice'
import { Wave } from './Wave'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const PHASES: { mode: Mode; label: string }[] = [
  { mode: 'listening', label: 'Listening' },
  { mode: 'thinking', label: 'Thinking' },
  { mode: 'speaking', label: 'Speaking' },
]

export function Demo() {
  const [id, setId] = useState(DEMO_IDS[0])
  const [q, setQ] = useState(0)
  const [asked, setAsked] = useState<string | null>(null)
  const [answer, setAnswer] = useState<string | null>(null)
  const [micStep, setMicStep] = useState<'off' | 'explain' | 'on' | 'denied'>('off')
  const stage = useRef<HTMLDivElement>(null)
  const run = useRef(0)
  const v = useVoice()
  const lum = byId(id)
  const key = `demo-${id}`
  const ours = v.key === key
  const mode: Mode = ours ? v.mode : 'idle'

  // the hologram (WebGL + ~24k particles) is built only as the demo nears the viewport
  const near = useInView<HTMLElement>('900px 0px 900px 0px')
  useEffect(() => {
    if (near.inView) preloadPortraits(DEMO_IDS.map((d) => byId(d).img))
  }, [near.inView])

  const reset = () => {
    run.current++
    stopAll()
    setAsked(null)
    setAnswer(null)
    setMicStep('off')
  }

  const respond = async (my: number, qi: number) => {
    think(key)
    await wait(1500)
    if (my !== run.current) return
    const text = DEMO_ANSWERS[id][qi]
    setAnswer(text)
    speak(key, text, lum.tts)
  }

  const ask = async (qi: number) => {
    reset()
    const my = run.current
    setQ(qi)
    setAsked(DEMO_QUESTIONS[qi])
    simulateListening(key)
    await wait(2200)
    if (my !== run.current) return
    respond(my, qi)
  }

  const startMic = async () => {
    run.current++
    setAnswer(null)
    const ok = await listen(key)
    if (!ok) {
      setMicStep('denied')
      return
    }
    setMicStep('on')
    setAsked(`${DEMO_QUESTIONS[q]} (spoken)`)
  }

  const finishMic = () => {
    const my = ++run.current
    setMicStep('off')
    respond(my, q)
  }

  const pick = (next: string) => {
    if (next === id) return
    reset()
    setId(next)
  }

  const status = mode === 'idle' ? 'Ready' : PHASES.find((p) => p.mode === mode)!.label

  return (
    <section className="section demo" id="demo" ref={near.ref}>
      <div className="section-head center">
        <p className="kicker mono">Live demo</p>
        <Decode text="Ask a question. Watch a mind answer." />
        <p>
          Choose a luminary and a question. The hologram listens, thinks, then answers out loud in their manner. You
          can also speak your question.
        </p>
      </div>

      <div className="demo-grid">
        <div className="demo-stage" ref={stage}>
          {near.inView && <HoloPortrait img={lum.img} anchor={stage} />}
          <span className="hud-corner tl" aria-hidden="true" />
          <span className="hud-corner tr" aria-hidden="true" />
          <span className="hud-corner bl" aria-hidden="true" />
          <span className="hud-corner br" aria-hidden="true" />
          <div className="demo-id">
            <p className="lum-name">{lum.name}</p>
            <p className="mono dim">{META[id].era}</p>
          </div>
          <span className={`demo-status mono ${mode !== 'idle' ? 'is-live' : ''}`}>
            <span className="live-dot" aria-hidden="true" />
            {status}
          </span>
          <ul className="demo-picker" aria-label="Choose a luminary">
            {DEMO_IDS.map((d) => {
              const l = byId(d)
              return (
                <li key={d}>
                  <button type="button" className={`pick ${d === id ? 'is-on' : ''}`} aria-pressed={d === id} onClick={() => pick(d)}>
                    <img src={portrait(l.img, 80)} alt="" />
                    <span>{shortName(l)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="demo-console panel">
          <ol className="phases" aria-label="Conversation state">
            {PHASES.map((p) => (
              <li key={p.mode} className={mode === p.mode ? 'is-on' : ''}>
                <span className="phase-bar" aria-hidden="true" />
                <span className="mono">{p.label}</span>
              </li>
            ))}
          </ol>

          <p className="console-label">Ask {shortName(lum)}</p>
          <div className="q-chips">
            {DEMO_QUESTIONS.map((text, i) => (
              <button key={text} type="button" data-cursor="Ask" className={`q-chip ${asked && q === i ? 'is-on' : ''}`} onClick={() => ask(i)}>
                {text}
              </button>
            ))}
          </div>

          <div className="transcript" aria-live="polite">
            <AnimatePresence initial={false}>
              {asked && (
                <motion.div key={`q-${asked}`} className="bubble you" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <span className="mono">You</span>
                  <p>{asked}</p>
                </motion.div>
              )}
              {mode === 'thinking' && (
                <motion.div key="thinking" className="bubble lum thinking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <span className="dots" aria-label={`${shortName(lum)} is thinking`}>
                    <i />
                    <i />
                    <i />
                  </span>
                </motion.div>
              )}
              {answer && (
                <motion.div key={`a-${answer}`} className="bubble lum" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <span className="mono">{shortName(lum)}</span>
                  <Caption text={answer} voiceKey={key} />
                </motion.div>
              )}
              {!asked && !answer && (
                <motion.p key="empty" className="transcript-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Pick a question above to begin.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <Wave active={mode === 'speaking' || mode === 'listening'} bars={40} />

          {micStep === 'explain' && (
            <div className="mic-explain">
              <p>
                Your browser will ask to use your microphone. It only moves the hologram while you talk. Nothing is
                recorded or sent, and the answer is a written sample.
              </p>
              <div className="row">
                <button type="button" className="btn btn-primary btn-sm" onClick={startMic}>
                  Allow microphone
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setMicStep('off')}>
                  Not now
                </button>
              </div>
            </div>
          )}
          {micStep === 'denied' && <p className="micro">Microphone is off. Pick a question above instead; it works the same way.</p>}

          <div className="console-actions">
            {micStep === 'on' ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={finishMic}>
                I’ve finished asking
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  reset()
                  setMicStep('explain')
                }}
              >
                <MicIcon />
                Ask out loud
              </button>
            )}
            {mode !== 'idle' && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
                <PlayIcon playing />
                Stop
              </button>
            )}
          </div>
          <p className="micro">
            A preview with sample answers written in each luminary’s manner, read by your browser’s built-in voice. Real
            conversations happen in the app.
          </p>
        </div>
      </div>
    </section>
  )
}
