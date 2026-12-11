import { useRef } from 'react'
import { m as motion, useInView } from 'framer-motion'
import { BREW_PROMISE } from '../content/promise'
import { fadeUp, inViewConfig, stagger, staggerItem } from '../lib/motion'
import SectionHeader from './SectionHeader'

function BrewPromise() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, inViewConfig)

  return (
    <section id="promise" className="relative w-full overflow-hidden bg-surface section-padding">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] max-w-full -translate-x-1/2"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(79,209,197,0.10) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="container-page relative">
        <SectionHeader
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          eyebrow="The Brew Promise"
          heading={
            <>
              Six Commitments, <span className="text-accent">In Writing</span>
            </>
          }
          description="Most horror stories about hiring outside engineers come down to the same few failures: vanishing teams, hostage code, and silence. These go into every contract, so none of them can happen with us."
        />

        <motion.ol
          role="list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.08)}
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {BREW_PROMISE.map(({ icon: Icon, title, description }, index) => (
            <motion.li
              key={title}
              variants={staggerItem}
              className="relative flex gap-4 rounded-2xl border border-white/5 bg-background p-6 sm:p-7"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <Icon aria-hidden="true" size={22} className="text-accent" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-xs font-bold tracking-widest text-accent/85">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-heading text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}

export default BrewPromise
