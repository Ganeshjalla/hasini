import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { CapabilitiesProvider, useCapabilities } from './hooks/useCapabilities'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import JourneyRail from './components/JourneyRail'
import Hero from './components/Hero'
import About from './components/About'
import Values from './components/Values'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Languages from './components/Languages'
import NextChapter from './components/NextChapter'
import Contact from './components/Contact'
import FinalScene from './components/FinalScene'
import Footer from './components/Footer'

function Shell() {
  const { reducedMotion } = useCapabilities()
  const [introDone, setIntroDone] = useState(false)
  const finishIntro = useCallback(() => setIntroDone(true), [])
  // Reduced motion → skip straight to the main page.
  const ready = introDone || reducedMotion

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[400] rounded-full bg-white px-4 py-2 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Background />
      <Cursor />
      <AnimatePresence>{!ready && <Intro key="intro" onDone={finishIntro} />}</AnimatePresence>
      <Navbar />
      <JourneyRail />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Values />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Languages />
        <NextChapter />
        <Contact />
        <FinalScene />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <CapabilitiesProvider>
      <Shell />
    </CapabilitiesProvider>
  )
}
