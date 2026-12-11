import { useRef } from 'react'
import { m as motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { TbArrowUpRight, TbCheck, TbMail } from 'react-icons/tb'
import { CONTACT_EMAIL } from '../content/company'
import { PRODUCTS, type Product } from '../content/products'
import { fadeUp, inViewConfig, stagger, staggerItem } from '../lib/motion'
import { BrowserFrame, PhoneFrame } from './DeviceFrame'
import SectionHeader from './SectionHeader'

interface ProductActionsProps {
  url?: Product['url'] | undefined
  contact: Product['contact'] | undefined
  primary?: boolean
}

function ProductActions({ url, contact, primary = false }: ProductActionsProps) {
  return (
    <>
      {contact && (
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(contact.subject)}`}
          className={`inline-flex shrink-0 items-center gap-2 text-sm ${
            primary
              ? 'btn-primary'
              : 'rounded-lg border border-line/20 px-4 py-2.5 font-heading font-semibold text-ink transition-colors hover:border-accent hover:text-accent'
          }`}
        >
          <TbMail aria-hidden="true" size={18} />
          {contact.label}
        </a>
      )}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex shrink-0 items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Try it live
          <span className="sr-only"> (opens in new tab)</span>
          <TbArrowUpRight aria-hidden="true" size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </>
  )
}

function Stack({ stack }: Pick<Product, 'stack'>) {
  return (
    <ul role="list" aria-label="Built with" className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li key={tech} className="rounded-md border border-line/10 px-2.5 py-1 text-xs text-secondary">
          {tech}
        </li>
      ))}
    </ul>
  )
}

/** The lead product: text on one side, phone screens on the other. */
function FeaturedProduct({ logo, title, kind, status, summary, details, features = [], stack, url, contact, screens = [] }: Product) {
  return (
    <motion.li
      variants={staggerItem}
      className="grid overflow-hidden rounded-3xl border border-line/10 bg-surface sm:col-span-2 lg:col-span-3 lg:grid-cols-[1fr,1.05fr]"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div className="flex items-center gap-4">
          {logo && <img src={logo} alt="" width={56} height={56} className="h-14 w-14 shrink-0" />}
          <div className="min-w-0">
            <h3 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{title}</h3>
            <p className="mt-0.5 text-xs text-secondary sm:text-sm">{kind}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-lg font-medium leading-snug text-ink">{summary}</p>
          <p className="text-sm leading-relaxed text-secondary sm:text-base">{details}</p>
        </div>
        <ul role="list" className="grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-ink">
              <TbCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-accent" />
              {feature}
            </li>
          ))}
        </ul>
        <Stack stack={stack} />
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
          <ProductActions url={url} contact={contact} primary />
          {status && <p className="text-sm font-medium text-accent">{status}</p>}
        </div>
      </div>

      {/* MyCircle360 leaf green. The phones run off the bottom edge on purpose. */}
      <div className="relative flex h-[22rem] items-start justify-center gap-3 overflow-hidden bg-[#1E6B43] px-4 pt-10 sm:h-[30rem] sm:gap-5 sm:px-8 lg:h-auto lg:min-h-[36rem] lg:items-end">
        {screens.map((screen, index) => (
          <PhoneFrame
            key={screen.src}
            screen={screen}
            className={`w-[42%] max-w-[18rem] shrink-0 sm:w-[31%] lg:w-[46%] ${index === 1 ? 'lg:-mb-10' : 'mt-14 lg:-mb-24'}`}
          />
        ))}
      </div>
    </motion.li>
  )
}

function ProductCard({ icon: Icon, title, kind, summary, details, stack, url, contact, screens, teaser }: Product & { teaser?: boolean }) {
  const screen = screens?.[0]

  return (
    <motion.li variants={staggerItem} className="flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface">
      {screen && (
        <div className="bg-line/[0.06] px-5 pt-5">
          <BrowserFrame screen={screen} className="rounded-b-none border-b-0" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 border-t border-line/10 p-6">
        <div className="flex items-center gap-3">
          <Icon aria-hidden="true" size={24} className="shrink-0 text-accent" />
          <div className="min-w-0">
            <h3 className="font-heading text-lg font-semibold text-ink">{title}</h3>
            <p className="text-xs text-secondary">{kind}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium leading-relaxed text-ink">{summary}</p>
          {!teaser && <p className="text-sm leading-relaxed text-secondary">{details}</p>}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-1">
          <Stack stack={stack} />
          <ProductActions url={url} contact={contact} />
        </div>
      </div>
    </motion.li>
  )
}

/** A product we haven't launched or named yet: one slim row. */
function UpcomingProduct({ icon: Icon, title, status, summary, details, contact }: Product) {
  return (
    <motion.li
      variants={staggerItem}
      className="flex flex-col gap-5 rounded-2xl border border-dashed border-line/25 p-6 sm:col-span-2 sm:p-8 md:flex-row md:items-center lg:col-span-3"
    >
      <Icon aria-hidden="true" size={36} className="shrink-0 text-accent" />
      <div className="min-w-0 flex-1">
        {status && <p className="text-sm font-medium text-accent">{status}</p>}
        <h3 className="mt-0.5 font-heading text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-secondary">
          {summary} {details}
        </p>
      </div>
      <div className="flex">
        <ProductActions contact={contact} />
      </div>
    </motion.li>
  )
}

interface OwnProductsProps {
  /** Render as the page's main section (h1 heading, clears the fixed navbar). */
  asPage?: boolean
  /** Home-page teaser: one-line summaries only, plus a link to /products. */
  teaser?: boolean
}

function OwnProducts({ asPage = false, teaser = false }: OwnProductsProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, inViewConfig)

  return (
    <section id="products" className={`theme-cream w-full bg-background section-padding ${asPage ? 'pt-28 sm:pt-36' : ''}`}>
      <div ref={ref} className="container-page">
        <SectionHeader
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          as={asPage ? 'h1' : 'h2'}
          eyebrow="Built In-House"
          heading={
            <>
              Our Own <span className="text-accent">Products</span>
            </>
          }
          description="SaaS products and tools we designed and built ourselves, from the first idea to working software. Running our own products keeps us thinking like product owners on every client project."
        />

        <motion.ul
          role="list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.1)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {PRODUCTS.map((product) => {
            if (product.featured) return <FeaturedProduct key={product.title} {...product} />
            if (product.upcoming) return <UpcomingProduct key={product.title} {...product} />
            return <ProductCard key={product.title} {...product} teaser={teaser} />
          })}
        </motion.ul>

        {teaser && (
          <p className="mt-8 text-center text-sm">
            <Link to="/products" className="font-semibold text-accent underline-offset-4 hover:underline">
              More about our products →
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

export default OwnProducts
