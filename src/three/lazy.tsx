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

export function preloadPortraits(imgs: string[]) {
  import('./HoloPortrait').then((m) => m.preloadPortraits(imgs))
}
