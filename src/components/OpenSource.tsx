import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Package } from 'lucide-react'
import { SiNpm, SiGithub } from 'react-icons/si'
import Project3DCard from './3d/Project3DCard'

interface NpmPackage {
  id: string
  name: string
  version: string
  platform: string
  description: string
  npmUrl: string
  repoUrl: string
  ecosystem: string
}

const packagesData: NpmPackage[] = [
  {
    id: 'n8n-nodes-nvidianim',
    name: '@shadow_boii/n8n-nodes-nvidianim',
    version: '0.1.7',
    platform: 'npm',
    ecosystem: 'n8n Community Node',
    description:
      'Custom n8n community node for integrating NVIDIA NIM hosted models and inference APIs directly into automated n8n workflows.',
    npmUrl: 'https://www.npmjs.com/package/@shadow_boii/n8n-nodes-nvidianim',
    repoUrl: 'https://github.com/pranavesh-n/n8n-nodes-nvidianim',
  },
  {
    id: 'n8n-nodes-supabase-chat-memory',
    name: 'n8n-nodes-supabase-chat-memory',
    version: '0.1.1',
    platform: 'npm',
    ecosystem: 'n8n Community Node',
    description:
      'Persistent AI Agent chat memory for n8n backed by Supabase PostgreSQL, supporting conversation history, session separation, and context management.',
    npmUrl: 'https://www.npmjs.com/package/n8n-nodes-supabase-chat-memory',
    repoUrl: 'https://github.com/pranavesh-n/n8n-node-supabase',
  },
]

export default function OpenSource() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" id="open-source">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p className="section-label">npm Registry</p>
          <h2 className="section-title">Open Source Contributions</h2>
          <p className="section-subtitle">
            Published community packages extending the n8n workflow automation ecosystem with AI inference and persistent memory.
          </p>
        </motion.div>

        <div className="oss-grid">
          {packagesData.map((pkg, i) => (
            <Project3DCard key={pkg.id} accentColor="#1D4ED8" intensity={4}>
              <motion.article
                className="oss-card"
                initial={{ opacity: 0, rotateX: 10, y: 28, scale: 0.96 }}
                animate={inView ? { opacity: 1, rotateX: 0, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
              >
                <div className="oss-card-header">
                  <div className="oss-icon-badge" aria-hidden="true">
                    <SiNpm size={24} />
                  </div>

                  <div className="oss-badges">
                    <span className="oss-ecosystem-pill">
                      <Package size={12} />
                      <span>{pkg.ecosystem}</span>
                    </span>
                    <span className="oss-version-pill">v{pkg.version}</span>
                  </div>
                </div>

                <h3 className="oss-package-name">{pkg.name}</h3>
                <p className="oss-package-desc">{pkg.description}</p>

                <div className="oss-actions">
                  <a
                    href={pkg.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <SiNpm size={15} />
                    <span>View on npm</span>
                    <ExternalLink size={13} />
                  </a>

                  <a
                    href={pkg.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <SiGithub size={15} />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </motion.article>
            </Project3DCard>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '28px' }}>
          <a
            href="https://www.npmjs.com/~shadow_boii"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <SiNpm size={15} />
            <span>View npm Profile (~shadow_boii)</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  )
}
