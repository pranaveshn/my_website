import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Milestone, Calendar, CheckCircle2, Zap } from 'lucide-react'

const milestones = [
  {
    title: '01 · Shree Niketan Patasala & VIT Chennai',
    year: '2023',
    status: 'Completed',
    accent: '#1D4ED8',
    text: 'Completed HSC at Shree Niketan Patasala (90.2%) and began B.Tech in Electronics and Communication Engineering at VIT Chennai.',
  },
  {
    title: '02 · Sikkanam Launch',
    year: '2025',
    status: 'Shipped',
    accent: '#EA580C',
    text: 'Built and shipped Sikkanam, a privacy-first Tamil Nadu travel PWA with a custom OSRM mapping engine and IRCTC/TNSTC fare pipelines.',
  },
  {
    title: '03 · Marakadhey & ValarchiX',
    year: '2026',
    status: 'Shipped',
    accent: '#7C3AED',
    text: 'Published Marakadhey across Chrome Web Store, Edge Add-ons, and Android, and shipped ValarchiX personal finance platform featuring the Valarchi Vaathi AI tutor.',
  },
  {
    title: '04 · Panam Dekho',
    year: '2026',
    status: 'Shipped',
    accent: '#B45309',
    text: 'Architected and launched Panam Dekho, a real-time personal finance and portfolio tracking platform with Convex cloud backend and IST market engine.',
  },
  {
    title: '05 · Danfoss Industries Internship',
    year: '2026',
    status: 'Completed',
    accent: '#047857',
    text: 'Completed Student Internship at Danfoss Industries Pvt Ltd, engineering Power Apps timesheet automation and Power BI analytics.',
  },
  {
    title: '06 · B.Tech ECE Graduation',
    year: '2027',
    status: 'In Progress',
    accent: '#D97706',
    text: 'Applying systems thinking and full-stack architecture to build high-performance web products and open-source developer tools.',
  },
]

export default function Journey() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" id="journey">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p className="section-label">Timeline</p>
          <h2 className="section-title">Engineering Journey</h2>
          <p className="section-subtitle">
            Key milestones across education, product launches, and industry experience.
          </p>
        </motion.div>

        <div className="railway-timetable">
          {milestones.map((item, i) => (
            <motion.div
              key={item.title}
              className="railway-station-card"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 + i * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <div className="railway-station-header">
                <div className="station-badge" style={{ backgroundColor: `${item.accent}14`, color: item.accent }}>
                  <Milestone size={15} />
                  <span>{item.title}</span>
                </div>
                <div className="station-year-badge">
                  <Calendar size={12} />
                  <span>{item.year}</span>
                </div>
              </div>

              <p className="station-desc">{item.text}</p>

              <div className="station-footer">
                <span className="station-status-pill" style={{ color: item.accent }}>
                  {i === milestones.length - 1 ? <Zap size={12} /> : <CheckCircle2 size={12} />}
                  {item.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
