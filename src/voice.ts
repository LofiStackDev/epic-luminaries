import { useSyncExternalStore } from 'react'
import type { Tts } from './data'

/**
 * One shared voice engine for the page. It owns speech playback (browser
 * speech synthesis), the microphone, and a smoothed 0..1 `level` that the
 * orb and waveforms read every frame without re-rendering React.
 */

export type Mode = 'idle' | 'listening' | 'thinking' | 'speaking'
type State = { mode: Mode; key: string | null; word: number }

let state: State = { mode: 'idle', key: null, word: -1 }
const listeners = new Set<() => void>()
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

export const signal = { level: 0.1 }
let pulse = 0
let micLevel = 0

export function useVoice() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )
}

/* ---------- level loop ---------- */
let loopStarted = false
function loop(t: number) {
  const s = t * 0.001
  let target: number
  if (state.mode === 'speaking') {
    const wobble = 0.5 + 0.5 * Math.sin(s * 11.0) * Math.sin(s * 4.3 + 1.2)
    target = 0.32 + 0.38 * pulse + 0.22 * wobble
    pulse *= 0.9
  } else if (state.mode === 'listening') {
    // real mic level when available, otherwise a gentle simulated voice
    const sim = simListen ? 0.18 + 0.22 * Math.abs(Math.sin(s * 5.1) * Math.sin(s * 2.3 + 0.7)) : 0
    target = Math.min(1, 0.12 + micLevel * 1.6 + sim)
  } else if (state.mode === 'thinking') {
    target = 0.22 + 0.08 * Math.sin(s * 6)
  } else {
    target = 0.1 + 0.05 * Math.sin(s * 1.3)
  }
  signal.level += (target - signal.level) * 0.14
  requestAnimationFrame(loop)
}
export function startLevelLoop() {
  if (loopStarted || typeof window === 'undefined') return
  loopStarted = true
  requestAnimationFrame(loop)
}

/* ---------- speech ---------- */
const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
let voices: SpeechSynthesisVoice[] = []
const loadVoices = () => {
  if (synth) voices = synth.getVoices()
}
if (synth) {
  loadVoices()
  synth.addEventListener?.('voiceschanged', loadVoices)
}

const FEMALE = /female|zira|heera|samantha|susan|hazel|kalpana|neerja|aria|jenny|sonia|libby|veena|karen|moira|tessa|fiona/i
const MALE = /male|david|mark|ravi|george|daniel|guy|ryan|prabhat|rishi|alex|fred|arthur|thomas/i

function pickVoice(tts: Tts) {
  if (!voices.length) loadVoices()
  const en = voices.filter((v) => v.lang.toLowerCase().startsWith('en'))
  const want = tts.female ? FEMALE : MALE
  const avoid = tts.female ? MALE : FEMALE
  const sameLang = en.filter((v) => v.lang.replace('_', '-').toLowerCase() === tts.lang.toLowerCase())
  const score = (v: SpeechSynthesisVoice) =>
    (sameLang.includes(v) ? 4 : 0) + (want.test(v.name) ? 3 : 0) - (avoid.test(v.name) && !want.test(v.name) ? 3 : 0)
  return [...en].sort((a, b) => score(b) - score(a))[0]
}

let timer: number | undefined
let token = 0

function wordStarts(text: string) {
  const starts: number[] = []
  const re = /\S+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) starts.push(m.index)
  return starts
}

/** Speak `text` as `key`. Captions advance via boundary events, or a timer when the voice gives none. */
export function speak(key: string, text: string, tts: Tts) {
  stopAll()
  const my = ++token
  const starts = wordStarts(text)
  const msPerWord = 60000 / (150 * tts.rate)
  let gotBoundary = false
  set({ mode: 'speaking', key, word: 0 })

  const finish = () => {
    if (my !== token) return
    window.clearInterval(timer)
    set({ mode: 'idle', key: null, word: -1 })
  }

  // Timer fallback: keeps captions and the orb moving even when the voice
  // fires no word events, or when speech synthesis is unavailable.
  timer = window.setInterval(() => {
    if (my !== token || gotBoundary) return
    const next = state.word + 1
    pulse = 1
    if (next >= starts.length) {
      if (!synth) finish()
      return
    }
    set({ word: next })
  }, msPerWord)

  if (!synth) return
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice(tts)
  if (v) u.voice = v
  u.lang = v?.lang ?? tts.lang
  u.rate = tts.rate
  u.pitch = tts.pitch
  u.onboundary = (e) => {
    if (my !== token || (e.name && e.name !== 'word')) return
    gotBoundary = true
    pulse = 1
    let i = starts.findIndex((s) => s > e.charIndex)
    i = i === -1 ? starts.length - 1 : i - 1
    set({ word: Math.max(0, i) })
  }
  u.onend = finish
  u.onerror = finish
  synth.speak(u)
}

/* ---------- microphone ---------- */
let stream: MediaStream | null = null
let ctx: AudioContext | null = null
let raf = 0

export async function listen(key: string) {
  stopAll()
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  } catch {
    return false
  }
  ctx = new AudioContext()
  const analyser = ctx.createAnalyser()
  analyser.fftSize = 512
  analyser.smoothingTimeConstant = 0.4
  ctx.createMediaStreamSource(stream).connect(analyser)
  const data = new Uint8Array(analyser.frequencyBinCount)
  const tick = () => {
    analyser.getByteFrequencyData(data)
    let sum = 0
    for (let i = 0; i < data.length; i++) sum += (data[i] / 255) ** 2
    micLevel = Math.sqrt(sum / data.length) * 2.2
    raf = requestAnimationFrame(tick)
  }
  tick()
  set({ mode: 'listening', key, word: -1 })
  return true
}

let simListen = false

/** Listening without a microphone: the visuals behave as if someone is speaking. */
export function simulateListening(key: string) {
  stopAll()
  simListen = true
  set({ mode: 'listening', key, word: -1 })
}

/** The pause between a question and an answer. */
export function think(key: string) {
  stopAll()
  set({ mode: 'thinking', key, word: -1 })
}

/** Snapshot for render loops that live outside React. */
export const voiceState = () => state

export function stopAll() {
  simListen = false
  token++
  window.clearInterval(timer)
  synth?.cancel()
  cancelAnimationFrame(raf)
  stream?.getTracks().forEach((t) => t.stop())
  stream = null
  ctx?.close().catch(() => {})
  ctx = null
  micLevel = 0
  if (state.mode !== 'idle') set({ mode: 'idle', key: null, word: -1 })
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
