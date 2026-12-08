import { useRef } from 'react'
import { m as motion, useInView } from 'framer-motion'
import { RECOMMENDATIONS_URL, TESTIMONIALS } from '../content/company'
import { fadeUp, inViewConfig, stagger, staggerItem } from '../lib/motion'
import SectionHeader from './SectionHeader'

// Renders nothing until real quotes are added to TESTIMONIALS.
function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, inViewConfig)

  if (TESTIMONIALS.length === 0) return null

  return (
    <section id="testimonials" className="theme-cream w-full bg-background section-padding pt-0 sm:pt-0">
      <div ref={ref} className="container-page">
        <SectionHeader
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          eyebrow="Recommendations"
          heading={
            <>
              What People Say <span className="text-accent">About Our Founder</span>
            </>
          }
          description="LinkedIn recommendations for Mathi from a US client-side lead, a former manager, and a senior colleague — from work before Brew Code Tech."
        />

        <motion.ul
          role="list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.1)}
          className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3"
        >
          {TESTIMONIALS.map(({ quote, name, role }) => (
            <motion.li key={name} variants={staggerItem} className="rounded-2xl border border-line/10 bg-surface p-6 sm:p-7">
              <figure className="flex h-full flex-col">
                <span aria-hidden="true" className="font-heading text-5xl leading-none text-accent/40">
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-sm leading-relaxed text-ink sm:text-base">{quote}</blockquote>
                <figcaption className="mt-auto pt-6 text-sm">
                  <span className="font-semibold text-ink">{name}</span>
                  <span className="block text-secondary">{role}</span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>

        <p className="mt-8 text-center text-sm text-secondary">
          <a href={RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline-offset-4 hover:underline">
            Read the full recommendations on LinkedIn →
          </a>
        </p>
      </div>
    </section>
  )
}

export default Testimonials
