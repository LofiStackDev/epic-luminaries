import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { Hero } from './components/Hero'
import { Faq, FinalCall, Footer, Gallery, Memorials, Minds, Nav, Pricing, Reverence, Steps } from './components/Sections'
import { Starfield } from './components/Starfield'
import { startLevelLoop, stopAll } from './voice'

function App() {
  useEffect(() => {
    startLevelLoop()
    const off = () => document.hidden && stopAll()
    document.addEventListener('visibilitychange', off)
    return () => document.removeEventListener('visibilitychange', off)
  }, [])

  return (
    <>
      <Starfield />
      <div className="nebula" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Minds />
        <Gallery />
        <Steps />
        <Memorials />
        <Reverence />
        <Pricing />
        <Faq />
        <FinalCall />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
