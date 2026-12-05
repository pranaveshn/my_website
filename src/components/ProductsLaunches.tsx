import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Rocket, Store, ArrowUpRight } from 'lucide-react'
import Project3DCard from './3d/Project3DCard'

interface ProductLaunch {
  id: string
  name: string
  category: string
  description: string
  thumbnail: string
  productHuntUrl: string
  boostUrl: string
  accent: string
}

const productsData: ProductLaunch[] = [
  {
    id: 'sikkanam',
    name: 'Sikkanam',
    category: 'Travel & Transit PWA',
    description:
      'Privacy-first full-stack travel planner for 100 Tamil Nadu cities with custom OSRM traffic and terrain routing, TNSTC/IRCTC fare estimation, and AI trip orchestration.',
    thumbnail: '/sikkanam-logo.jpg',
    productHuntUrl: 'https://www.producthunt.com/products/sikkanam',
    boostUrl: 'https://sellwithboost.com/startups/sikkanam',
    accent: '#EA580C',
  },
  {
    id: 'panam-dekho',
    name: 'Panam Dekho',
    category: 'Personal Finance & Valuation',
    description:
      'Real-time personal finance and portfolio tracker featuring 35s live IST stock and mutual fund P/L valuation, database-backed API caching, and one-click statement ingestion.',
    thumbnail: '/panampaaru-logo.png',
    productHuntUrl:
      'https://www.producthunt.com/products/panam-paaru?launch=panam-paaru',
    boostUrl:
      'https://sellwithboost.com/startups/panam-dekho-see-your-money-control-your-spending',
    accent: '#B45309',
  },
  {
    id: 'valarchix',
    name: 'ValarchiX',
    category: 'Wealth & FinTech Learning',
    description:
      'Personal finance learning platform with portfolio strategy simulations, mutual fund and inflation-adjusted retirement calculators, and an AI-powered interactive finance tutor.',
    thumbnail: '/valarchix-logo.png',
    productHuntUrl: 'https://www.producthunt.com/products/valarchix',
    boostUrl: 'https://sellwithboost.com/startups/valarchix',
    accent: '#10B981',
  },
  {
    id: 'marakadhey',
    name: 'Marakadhey',
    category: 'Productivity & Reminders',
    description:
      'Cross-platform opportunity reminder across Chrome, Edge, and Android that syncs browser notifications with Google, Outlook, and Yahoo calendars so deadlines are never missed.',
    thumbnail: '/marakadhey-logo.jpg',
    productHuntUrl:
      'https://www.producthunt.com/products/marakadhey/marakadhey/launch-day?utm_source=my-products',
    boostUrl: 'https://sellwithboost.com/startups/marakadhey',
    accent: '#A855F7',
  },
]

export default function ProductsLaunches() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" id="launches">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p className="section-label">Product Launches</p>
          <h2 className="section-title">Products &amp; Launches</h2>
          <p className="section-subtitle">
            Shipped products launched on Product Hunt and listed on Sell With Boost, built to solve everyday finance, travel, and productivity problems.
          </p>
        </motion.div>

        <div className="launches-grid">
          {productsData.map((product, i) => (
            <Project3DCard key={product.id} accentColor={product.accent} intensity={4}>
              <motion.article
                className="launch-card"
                initial={{ opacity: 0, rotateX: 10, y: 28, scale: 0.96 }}
                animate={inView ? { opacity: 1, rotateX: 0, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
              >
                <div className="launch-card-top">
                  <div
                    className="launch-thumb-wrap"
                    style={{ borderColor: `${product.accent}35` }}
                  >
                    <img
                      src={product.thumbnail}
                      alt={`${product.name} logo`}
                      className="launch-thumb"
                      loading="lazy"
                    />
                  </div>

                  <div className="launch-meta">
                    <span
                      className="launch-category"
                      style={{ color: product.accent }}
                    >
                      {product.category}
                    </span>
                    <h3 className="launch-title">{product.name}</h3>
                  </div>
                </div>

                <p className="launch-description">{product.description}</p>

                <div className="launch-footer">
                  <a
                    href={product.productHuntUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Rocket size={14} />
                    <span>Product Hunt</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href={product.boostUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Store size={14} />
                    <span>Sell With Boost</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            </Project3DCard>
          ))}
        </div>
      </div>
    </section>
  )
}
