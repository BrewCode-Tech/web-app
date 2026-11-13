import { useRef } from 'react'
import { m as motion, useInView } from 'framer-motion'
import { inViewConfig, stagger, staggerItem } from '../lib/motion'

// The founder's track record — every figure matches src/content/caseStudies.ts and the founder's portfolio.
const PROOF = [
  { metric: '5+ yrs', label: 'building SaaS and AI products for US clients' },
  { metric: '1,000–1,500', label: 'AI-written emails sent a day in production' },
  { metric: '4', label: 'ERP partners integrated via APIs and Kafka' },
  { metric: '40%+', label: 'faster dashboards from SQL tuning' },
]

function ProofStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, inViewConfig)

  return (
    <section aria-label="Founder track record" className="w-full border-y border-white/5 bg-surface">
      <div ref={ref} className="container-page py-10 sm:py-12">
        <motion.ul
          role="list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.08)}
          className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4"
        >
          {PROOF.map(({ metric, label }) => (
            <motion.li key={label} variants={staggerItem} className="min-w-0">
              <p className="font-heading text-2xl font-bold text-white sm:text-3xl">{metric}</p>
              <p className="mt-1 text-xs leading-snug text-secondary sm:text-sm">{label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export default ProofStrip
