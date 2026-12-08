/** Bridge to the boot screen defined inline in index.html. */
declare global {
  interface Window {
    __boot?: { step: (p: number, msg?: string) => void; done: () => void }
    __bootDone?: boolean
  }
}

export const bootStep = (p: number, msg?: string) => window.__boot?.step(p, msg)
export const bootDone = () => window.__boot?.done()
export const isBooted = () => typeof window === 'undefined' || !document.getElementById('boot') || !!window.__bootDone

/** Runs `cb` once the boot screen has cleared (immediately if it already has). */
export function onBooted(cb: () => void) {
  if (isBooted()) {
    cb()
    return () => {}
  }
  window.addEventListener('boot:done', cb, { once: true })
  return () => window.removeEventListener('boot:done', cb)
}

/** Called by the hero's 3D core once shaders are compiled and frames are flowing. */
export function signalCoreReady() {
  window.dispatchEvent(new Event('lumen:ready'))
}

export function startBootMilestones() {
  bootStep(0.35, 'Loading the luminaries')
  document.fonts?.ready.then(() => bootStep(0.6, 'Waking the voice core'))
  window.addEventListener(
    'lumen:ready',
    () => {
      bootStep(0.97, 'Voice core online')
      bootDone()
    },
    { once: true },
  )
}
