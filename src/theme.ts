/**
 * Three art directions share one codebase:
 *  - "gilded": the brand's gold leaf on midnight (epic-luminaries.vercel.app)
 *  - "aurora": electric blue and violet on deep navy (epic-luminaries-aurora.vercel.app)
 *  - "gradient": Gilded, set on a slow living gradient instead of a starfield (epic-luminaries-gradient.vercel.app)
 * The theme comes from ?theme=, else the hostname. index.html sets
 * data-theme before first paint so there is no flash.
 */
export type Theme = 'gilded' | 'aurora' | 'gradient'

export function detectTheme(): Theme {
  if (typeof window === 'undefined') return 'gilded'
  const q = new URLSearchParams(window.location.search).get('theme')
  if (q === 'aurora' || q === 'gilded' || q === 'gradient') return q
  const host = window.location.hostname
  if (host.includes('aurora')) return 'aurora'
  if (host.includes('gradient')) return 'gradient'
  return 'gilded'
}

export const THEME: Theme = detectTheme()

/** Colours for WebGL scenes (CSS tokens can't reach shaders). */
export const GL = {
  gilded: {
    core: '#fff1c8',
    hi: '#f6dc98',
    mid: '#d4a84b',
    deep: '#3a2408',
    rim: '#e7b65a',
    accent: '#8f7bff',
    particle: '#f0d48a',
    bars: '#f0d48a',
  },
  aurora: {
    core: '#e6f6ff',
    hi: '#8fd8ff',
    mid: '#5b6cff',
    deep: '#120a3a',
    rim: '#3fe0ff',
    accent: '#b46cff',
    particle: '#a9b8ff',
    bars: '#7fd6ff',
  },
  gradient: {
    core: '#fff1c8',
    hi: '#f6dc98',
    mid: '#d4a84b',
    deep: '#2e1d06',
    rim: '#e7b65a',
    accent: '#b8862b',
    particle: '#f0d48a',
    bars: '#f0d48a',
  },
}[THEME]
