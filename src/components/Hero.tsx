import { motion } from 'framer-motion'
import { ArrowRight, FileText, Search, Mail } from 'lucide-react'
import SocialLinks from './SocialLinks'
import Project3DCard from './3d/Project3DCard'

interface HeroProps {
  onOpenResume: () => void
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        <motion.div
          className="hero-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column - Editorial Intro */}
          <div className="hero-text-col">
            <motion.div variants={itemVariants} className="hero-status-line">
              <span className="hero-status-dot" />
              <span>VIT Chennai · ECE 2027 · Full-Stack &amp; AI Systems</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-name">
              Pranavesh N
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-tagline">
              Building practical web products, transit routing engines, and open-source n8n tooling.
            </motion.p>

            <motion.p variants={itemVariants} className="hero-description">
              Final-year Electronics and Communication Engineering student shipping end-to-end financial calculators, browser extensions, and AI workflow packages used in production.
            </motion.p>

            <motion.div variants={itemVariants} className="hero-ai-badge">
              <Search size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span>
                Recognized on <strong>Google Search AI Overview</strong> for{' '}
                <strong>ValarchiX</strong>, <strong>Marakadhey</strong>, <strong>Sikkanam</strong> & <strong>PanamDekho</strong>
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-stats-grid">
              <div className="hero-stat-card">
                <span className="hero-stat-number">4</span>
                <span className="hero-stat-label">Live Products Shipped</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-number">2</span>
                <span className="hero-stat-label">Published npm Packages</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-number">2027</span>
                <span className="hero-stat-label">B.Tech ECE, VIT Chennai</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-cta-group">
              <a href="#projects" className="btn btn-primary" id="hero-projects-btn">
                <span>Explore Products</span>
                <ArrowRight size={15} />
              </a>
              <button onClick={onOpenResume} className="btn btn-secondary" id="hero-resume-btn">
                <FileText size={15} />
                <span>View Resume</span>
              </button>
              <a href="#contact" className="btn btn-secondary" id="hero-contact-btn">
                <Mail size={15} />
                <span>Get in Touch</span>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} style={{ marginTop: '24px', width: '100%' }}>
              <SocialLinks />
            </motion.div>
          </div>

          {/* Right Column - 3D Interactive Portrait */}
          <motion.div variants={itemVariants} className="hero-visual-col">
            <div className="hero-3d-stage">
              <Project3DCard accentColor="#1D4ED8" intensity={6.5}>
                <figure className="hero-portrait-card">
                  <div className="hero-avatar-frame">
                    <img
                      src="/pranavesh-photo.jpg"
                      alt="Pranavesh N presenting at VIT Chennai"
                      className="hero-avatar-img"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="hero-portrait-caption">
                    <span className="hero-portrait-title">Pranavesh Nandakumar</span>
                    <span className="hero-portrait-meta">VIT Chennai · Creator of Sikkanam, Panam Dekho, ValarchiX &amp; Marakadhey</span>
                  </figcaption>
                </figure>
              </Project3DCard>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
