import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import SmoothScroll from './components/SmoothScroll'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Skills from './components/Skills'
import PageTransition from './components/PageTransition'
import Projects from './components/Projects'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-accent focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <SmoothScroll />
      <Background />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <PageTransition />
      {!ready && <Preloader onDone={done} />}
      <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 0.6 }}>
        <Hero ready={ready} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </motion.main>
    </>
  )
}

