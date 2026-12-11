import { m as motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import { TbBrandGithub, TbClockHour4, TbLock } from 'react-icons/tb'
import { ease, fadeUpWithDelay } from '../lib/motion'
import { CAL_BOOKING_URL } from '../content/company'
import { BrowserFrame, PhoneFrame, type Screen } from './DeviceFrame'
import Eyebrow from './Eyebrow'

// The three things teams worry about most when hiring outside help, answered up front.
const TRUST_CHIPS: { icon: IconType; label: string }[] = [
  { icon: TbBrandGithub, label: 'Code in your GitHub from day one' },
  { icon: TbClockHour4, label: 'Daily overlap with your hours' },
  { icon: TbLock, label: 'NDA before we talk details' },
]

const WEB_SCREEN: Screen = {
  src: '/products/billcheck.webp',
  alt: 'BillCheck, our web app that turns a bill into checked data',
  width: 1200,
  height: 900,
}
const PHONE_SCREEN: Screen = {
  src: '/products/mycircle360-home.webp',
  alt: 'MyCircle360 home screen on a phone, with the next event, a notice from the committee, and a payment due',
  width: 540,
  height: 1174,
}

/** Two of our own products: a web app behind, a mobile app in front. */
function ProductVisual() {
  return (
    <motion.figure {...fadeUpWithDelay(0.4)} className="w-full max-w-xl">
      <div className="relative pb-[14%] pr-[16%]">
        <BrowserFrame screen={WEB_SCREEN} eager className="shadow-2xl shadow-black/60" />
        <PhoneFrame screen={PHONE_SCREEN} eager className="!absolute bottom-0 right-0 w-[35%]" />
      </div>
      <figcaption className="mt-5 text-sm text-secondary">
        Two of our own products: BillCheck on the web, MyCircle360 on mobile.
      </figcaption>
    </motion.figure>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-background pt-16"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <radialGradient id="grid-fade" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" mask="url(#grid-mask)" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(79,209,197,0.07) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(79,209,197,0.05) 0%, transparent 70%)' }}
      />

      <div className="container-page relative z-10 py-12 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <Eyebrow {...fadeUpWithDelay(0.1)} className="mb-5">
              Software &amp; SaaS company
            </Eyebrow>

            <h1 className="font-heading text-[2.25rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              We Build Software.
              <br />
              Yours and{' '}
              <span className="relative inline-block">
                <span className="text-accent">Ours.</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.9, ease }}
                  style={{ originX: 0 }}
                  className="absolute -bottom-1 left-0 h-0.5 w-full bg-accent/40"
                />
              </span>
            </h1>

            <motion.p
              {...fadeUpWithDelay(0.35)}
              className="mt-6 max-w-lg text-base leading-relaxed text-secondary sm:text-lg md:text-xl"
            >
              We build web and mobile apps, add features to platforms you already run, and keep them
              working well. We also build and run our own SaaS products.
            </motion.p>

            <motion.div {...fadeUpWithDelay(0.5)} className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group flex items-center justify-center gap-2 text-center text-sm sm:text-base"
              >
                Book a Free 30-Min Call
                <span className="sr-only"> (opens in new tab)</span>
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <Link
                to="/products"
                className="rounded-lg border border-white/10 px-5 py-3 text-center font-heading text-sm font-semibold text-white transition-colors hover:border-accent/60 hover:text-accent sm:text-base"
              >
                See Our Products
              </Link>
            </motion.div>

            <motion.ul
              {...fadeUpWithDelay(0.65)}
              role="list"
              className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-8 sm:flex-row sm:flex-wrap sm:gap-x-6"
            >
              {TRUST_CHIPS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm text-secondary">
                  <Icon aria-hidden="true" size={18} className="shrink-0 text-accent" />
                  {label}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="flex justify-center lg:justify-end">
            <ProductVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
