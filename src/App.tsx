import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ProductsLaunches from './components/ProductsLaunches'
import OpenSource from './components/OpenSource'
import Experience from './components/Experience'
import Journey from './components/Journey'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ResumeModal from './components/ResumeModal'
import ThreeScene from './components/3d/ThreeScene'

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const handleOpenResume = () => setIsResumeOpen(true)
  const handleCloseResume = () => setIsResumeOpen(false)

  return (
    <div className="app-main-layout">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <ThreeScene />
      <Navbar onOpenResume={handleOpenResume} />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero onOpenResume={handleOpenResume} />
        <div className="section-divider" />
        <About onOpenResume={handleOpenResume} />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <ProductsLaunches />
        <div className="section-divider" />
        <OpenSource />
        <div className="section-divider" />
        <Experience />
        <div className="section-divider" />
        <Journey />
        <div className="section-divider" />
        <Achievements />
        <div className="section-divider" />
        <Contact onOpenResume={handleOpenResume} />
      </main>

      <Footer />
      <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
    </div>
  )
}
