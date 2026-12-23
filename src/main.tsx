import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './styles.css'
import { Demo } from './components/Demo'
import { Hero } from './components/Hero'
import { Pantheon } from './components/Pantheon'
import { SantaEvent } from './components/SantaEvent'
import { Flow } from './components/Flow'
import { FooterGilded } from './components/FooterGilded'
import { THEME } from './theme'
import { Capabilities, Conversation, Faq, FinalCall, Footer, Memorial, Nav, Pricing, Principles, Values } from './components/Sections'
import { Starfield } from './components/Starfield'
import { GradientField } from './components/GradientField'
import { Reticle } from './components/fx'
import { prefersReducedMotion, startLevelLoop, stopAll } from './voice'
import { startBootMilestones } from './boot'

startBootMilestones()

function App() {
  useEffect(() => {
    startLevelLoop()
    const off = () => document.hidden && stopAll()
    document.addEventListener('visibilitychange', off)

    let lenis: Lenis | null = null
    let raf = 0
    if (!prefersReducedMotion()) {
      lenis = new Lenis({ duration: 1.15, anchors: { offset: -72 }, smoothWheel: true })
      const tick = (t: number) => {
        lenis?.raf(t)
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    return () => {
      document.removeEventListener('visibilitychange', off)
      cancelAnimationFrame(raf)
      lenis?.destroy()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {THEME !== 'gradient' && <Starfield />}
      {THEME === 'gradient' && <GradientField />}
      <div className="nebula" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Reticle />
      <Nav />
      <main id="main">
        <Hero />
        <SantaEvent />
        <Values />
        <Demo />
        <Flow />
        <Capabilities />
        <Pantheon />
        <Conversation />
        <Principles />
        <Memorial />
        <Pricing />
        <Faq />
        <FinalCall />
      </main>
      {THEME !== 'aurora' ? <FooterGilded /> : <Footer />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
