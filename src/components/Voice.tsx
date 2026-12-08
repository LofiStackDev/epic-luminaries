import type { Luminary } from '../data'
import { speak, stopAll, useVoice } from '../voice'

/** Text whose words light up as they are spoken under `voiceKey`. */
export function Caption({ text, voiceKey, className }: { text: string; voiceKey: string; className?: string }) {
  const v = useVoice()
  const live = v.mode === 'speaking' && v.key === voiceKey
  const words = text.split(/\s+/)
  return (
    <p className={`caption ${live ? 'is-live' : ''} ${className ?? ''}`}>
      {words.map((w, i) => (
        <span key={i} className={live ? (i < v.word ? 'said' : i === v.word ? 'now' : '') : ''}>
          {w}{' '}
        </span>
      ))}
    </p>
  )
}

export function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
    </svg>
  )
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
    </svg>
  )
}

/** Toggle button that plays `text` in the luminary's voice. */
export function HearButton({
  lum,
  text,
  voiceKey,
  label,
  className = 'btn btn-ghost btn-sm',
}: {
  lum: Luminary
  text: string
  voiceKey: string
  label: string
  className?: string
}) {
  const v = useVoice()
  const playing = v.mode === 'speaking' && v.key === voiceKey
  return (
    <button
      type="button"
      className={className}
      aria-pressed={playing}
      data-cursor={playing ? 'Stop' : 'Listen'}
      onClick={() => (playing ? stopAll() : speak(voiceKey, text, lum.tts))}
    >
      <PlayIcon playing={playing} />
      {playing ? 'Stop' : label}
    </button>
  )
}
