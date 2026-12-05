import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

import {
  SiGooglechrome,
  SiProducthunt,
} from 'react-icons/si'

import { FaEdge } from 'react-icons/fa'

import {
  Plane,
  Bell,
  TrendingUp,
  Boxes,
  Wallet,
  GitBranch,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'

const achievements = [
  {
    icon: <SiProducthunt />,
    text: 'Product Hunt Launch',
    type: 'brand',
  },
  {
    icon: <SiGooglechrome />,
    text: 'Marakadhey Published on Chrome Web Store',
    type: 'brand',
  },
  {
    icon: <FaEdge />,
    text: 'Marakadhey Published on Microsoft Edge Add-ons',
    type: 'brand',
  },
  {
    icon: <Plane />,
    text: 'Sikkanam — Tamil Nadu Travel Platform',
    type: 'lucide',
  },
  {
    icon: <Bell />,
    text: 'Marakadhey — Opportunity Reminder',
    type: 'lucide',
  },
  {
    icon: <TrendingUp />,
    text: 'ValarchiX — Personal Finance Platform',
    type: 'lucide',
  },
  {
    icon: <Wallet />,
    text: 'Panam Dekho — Neo-Brutalist Finance & Valuation Engine',
    type: 'lucide',
  },
  {
    icon: <Boxes />,
    text: '4 Live Products Built & Published',
    type: 'lucide',
  },
  {
    icon: <GitBranch />,
    text: 'XERJ Corpus Hub Contributor — Open Reference Memory for AI Coding Agents',
    type: 'lucide',
    href: 'https://hub.xerj.org/contributors/pranavesh-n',
  },
]

export default function Achievements() {
  const ref = useRef(null)
  const [hubStars, setHubStars] = useState<number>(1)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/xerj-stars', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.stars === 'number' && Number.isFinite(data.stars)) {
          setHubStars(data.stars)
        }
      })
      .catch(() => {
        // Keep fallback count when offline or running outside Vercel
      })

    return () => controller.abort()
  }, [])

  const inView = useInView(ref, {
    once: true,
    margin: '-100px',
  })

  return (
    <section className="achievements-section">
      <div ref={ref}>

        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={
            inView
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {}
          }
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
        >
          <div>Achievements</div>

          <h2>Milestones</h2>

          <p>
            Turning ideas into products.
          </p>
        </motion.div>

        {/* Featured XERJ Corpus Hub Spotlight */}
        <motion.div
          className="xerj-spotlight"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <a
            href="https://hub.xerj.org/contributors/pranavesh-n"
            target="_blank"
            rel="noopener noreferrer"
            className="xerj-image-link"
            aria-label="View Pranavesh N on XERJ Corpus Hub"
          >
            <img
              src="/xerj-corpus-hub.jpg"
              alt="Pranavesh N XERJ Corpus Hub contributor profile"
              className="xerj-spotlight-img"
              loading="lazy"
            />
          </a>

          <div className="xerj-spotlight-body">
            <span className="xerj-badge">
              <GitBranch size={13} />
              <span>Corpus Hub Contributor • Dated 2026-10-13</span>
            </span>

            <h3 className="xerj-title">XERJ Corpus Hub — Open Reference Memory</h3>

            <p className="xerj-desc">
              Selected as a contributor (<span className="xerj-handle">@pranavesh-n</span>) to the XERJ Corpus Hub, the open reference memory AI coding agents search for worked examples before writing code.
            </p>

            <div className="xerj-stats-row">
              <span><strong>1</strong> Corpus</span>
              <span><strong>1</strong> Selected Commit</span>
              <span><strong>5</strong> Files</span>
              <span><strong>531</strong> Lines</span>
              <span><strong>{hubStars}</strong> {hubStars === 1 ? 'Hub Star' : 'Hub Stars'}</span>
            </div>

            <div>
              <a
                href="https://hub.xerj.org/contributors/pranavesh-n"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>View Contributor Profile</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Achievement Cards */}
        <div className="achievements-row">
          {achievements.map((item, i) => {
            const cardContent = (
              <>
                <span className={`achievement-icon ${item.type}`}>
                  {item.icon}
                </span>

                <span className="achievement-text">
                  {item.text}
                </span>

                {'href' in item && item.href && (
                  <ArrowUpRight size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                )}
              </>
            )

            const motionProps = {
              className: 'achievement-card',
              initial: {
                opacity: 0,
                y: 30,
                scale: 0.95,
              },
              animate: inView
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }
                : {},
              transition: {
                duration: 0.5,
                delay: 0.15 + i * 0.08,
                ease: [0.16, 1, 0.3, 1] as const,
              },
              whileHover: {
                y: -4,
                scale: 1.02,
              },
            }

            return 'href' in item && item.href ? (
              <motion.a
                key={item.text}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                {...motionProps}
              >
                {cardContent}
              </motion.a>
            ) : (
              <motion.div key={item.text} {...motionProps}>
                {cardContent}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}