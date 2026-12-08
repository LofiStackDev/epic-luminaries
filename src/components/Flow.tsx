import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { DEMO_ANSWERS, DEMO_QUESTIONS, FLOW, byId, portrait } from '../data'
import { prefersReducedMotion } from '../voice'
import { Decode, useInView } from './fx'

const STEP_MS = 4600
const QUESTION = DEMO_QUESTIONS[0]
const ANSWER = DEMO_ANSWERS.tagore[0]

/** The animated "screen" for each step of a conversation. */
function Stage({ i }: { i: number }) {
  const tagore = byId('tagore')
  switch (i) {
    case 0:
      return (
        <div className="st st-ask">
          <div className="st-mic" aria-hidden="true">
            <span />
            <span />
            <span />
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </div>
          <p className="st-typed">
            <span>{QUESTION}</span>
          </p>
        </div>
      )
    case 1:
      return (
        <div className="st st-listen">
          <div className="st-bars" aria-hidden="true">
            {Array.from({ length: 42 }, (_, k) => (
              <span key={k} style={{ animationDelay: `${(k % 7) * -0.17}s`, ['--h' as string]: `${25 + ((k * 53) % 75)}%` }} />
            ))}
          </div>
          <p className="st-words">
            {QUESTION.split(' ').map((w, k) => (
              <motion.span key={k} initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.25 + k * 0.16 }}>
                {w}{' '}
              </motion.span>
            ))}
          </p>
          <span className="st-chip mono">Question understood</span>
        </div>
      )
    case 2:
      return (
        <div className="st st-reflect">
          <svg className="st-web" viewBox="0 0 400 260" aria-hidden="true">
            {[
              [70, 60],
              [330, 60],
              [200, 228],
            ].map(([x, y], k) => (
              <g key={k}>
                <line x1="200" y1="120" x2={x} y2={y} className="st-link" style={{ animationDelay: `${k * 0.35}s` }} />
                <circle r="3" className="st-pulse" style={{ animationDelay: `${0.9 + k * 0.35}s`, offsetPath: `path('M ${x} ${y} L 200 120')` }} />
              </g>
            ))}
          </svg>
          <img className="st-core" src={portrait(tagore.img, 160)} alt="" />
          {[
            ['Life', 'st-n1'],
            ['Writings', 'st-n2'],
            ['Era', 'st-n3'],
          ].map(([label, cls], k) => (
            <span key={label} className={`st-node mono ${cls}`} style={{ animationDelay: `${0.4 + k * 0.35}s` }}>
              {label}
            </span>
          ))}
        </div>
      )
    case 3:
      return (
        <div className="st st-answer">
          <div className="st-speaker">
            <img src={portrait(tagore.img, 120)} alt="" />
            <div>
              <p className="lum-name sm">{tagore.name}</p>
              <div className="st-mini-bars" aria-hidden="true">
                {Array.from({ length: 18 }, (_, k) => (
                  <span key={k} style={{ animationDelay: `${(k % 6) * -0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
          <p className="st-answer-text">
            {ANSWER.split(' ').map((w, k) => (
              <span key={k} style={{ animationDelay: `${0.3 + k * 0.11}s` }}>
                {w}{' '}
              </span>
            ))}
          </p>
        </div>
      )
    default:
      return (
        <div className="st st-remember">
          {[
            ['Earlier', 'A hard decision at work'],
            ['Last time', 'Fear of failing'],
            ['Today', 'Picks up where you left off'],
          ].map(([when, what], k) => (
            <div key={when} className="st-visit" style={{ animationDelay: `${0.2 + k * 0.45}s` }}>
              <span className="st-dot" aria-hidden="true" />
              <span className="mono dim">{when}</span>
              <span>{what}</span>
            </div>
          ))}
          <p className="micro">Example of how a conversation carries over between visits.</p>
        </div>
      )
  }
}

export function Flow() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)
  const { ref, inView } = useInView<HTMLDivElement>('0px 0px -20% 0px')
  const still = prefersReducedMotion()

  useEffect(() => {
    if (!inView || !auto || still) return
    const t = window.setTimeout(() => setStep((s) => (s + 1) % FLOW.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [step, inView, auto, still])

  return (
    <section className="section flow2" id="how">
      <div className="section-head">
        <p className="kicker mono">How it works</p>
        <Decode text="From your question to their voice." />
        <p>Every conversation moves through the same five steps, whether you speak or type. Select a step to see it.</p>
      </div>

      <div className="flow2-grid" ref={ref}>
        <ol className="flow2-steps">
          {FLOW.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={`f2-step ${i === step ? 'is-on' : ''} ${i < step ? 'is-done' : ''}`}
                aria-current={i === step ? 'step' : undefined}
                onClick={() => {
                  setStep(i)
                  setAuto(false)
                }}
              >
                <span className="f2-num mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="f2-text">
                  <span className="f2-title">{s.title}</span>
                  <span className="f2-body">
                    <span>{s.body}</span>
                  </span>
                </span>
                <span className="f2-progress" aria-hidden="true">
                  {i === step && auto && inView && !still && <i key={step} style={{ animationDuration: `${STEP_MS}ms` }} />}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="flow2-stage panel" aria-live="polite">
          <span className="hud-corner tl" aria-hidden="true" />
          <span className="hud-corner tr" aria-hidden="true" />
          <span className="hud-corner bl" aria-hidden="true" />
          <span className="hud-corner br" aria-hidden="true" />
          <div className="f2-head mono">
            <span>
              Step {String(step + 1).padStart(2, '0')} of {String(FLOW.length).padStart(2, '0')}
            </span>
            <span className="f2-head-title">{FLOW[step].title}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              className="f2-screen"
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(6px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.01, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stage i={step} />
            </motion.div>
          </AnimatePresence>
          <div className="f2-rail" aria-hidden="true">
            {FLOW.map((_, i) => (
              <span key={i} className={i <= step ? 'is-on' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
