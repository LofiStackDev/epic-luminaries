import { lazy, Suspense, type ComponentProps } from 'react'

/* three.js scenes load in their own chunk so text and layout paint first. */
const LumenOrbImpl = lazy(() => import('./LumenOrb').then((m) => ({ default: m.LumenOrb })))
const HoloPortraitImpl = lazy(() => import('./HoloPortrait').then((m) => ({ default: m.HoloPortrait })))

export function LumenOrb(props: ComponentProps<typeof LumenOrbImpl>) {
  return (
    <Suspense fallback={<div className="lumen lumen-loading" aria-hidden="true" />}>
      <LumenOrbImpl {...props} />
    </Suspense>
  )
}

export function HoloPortrait(props: ComponentProps<typeof HoloPortraitImpl>) {
  return (
    <Suspense fallback={null}>
      <HoloPortraitImpl {...props} />
    </Suspense>
  )
}

/** Samples portraits one at a time in idle moments so scrolling never hitches. */
export function preloadPortraits(imgs: string[]) {
  import('./HoloPortrait').then((m) => {
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 2500 }) : setTimeout(cb, 200))
    const next = (i: number) => {
      if (i >= imgs.length) return
      idle(() => {
        m.preloadPortraits([imgs[i]])
        next(i + 1)
      })
    }
    next(0)
  })
}
