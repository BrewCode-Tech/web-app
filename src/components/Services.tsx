import { useRef } from 'react'
import { m as motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import {
  TbBrain,
  TbBug,
  TbBulb,
  TbDatabase,
  TbDeviceMobile,
  TbPuzzle,
  TbRocket,
  TbTool,
  TbWorldWww,
} from 'react-icons/tb'
import { fadeUp, inViewConfig, stagger, staggerItem } from '../lib/motion'
import SectionHeader from './SectionHeader'

interface Service {
  icon: IconType
  title: string
  description: string
}

// What a client can come to us for, whatever the technology.
const WAYS_WE_HELP: Service[] = [
  {
    icon: TbRocket,
    title: 'Build something new',
    description: 'Web apps, SaaS products, and mobile apps, from first idea to launch.',
  },
  {
    icon: TbPuzzle,
    title: 'Add to what you have',
    description: 'New features, integrations, and AI inside your existing platform.',
  },
  {
    icon: TbTool,
    title: 'Maintain and improve',
    description: 'Bug fixes, upgrades, faster pages and queries, and better tests.',
  },
]

const SERVICES: Service[] = [
  {
    icon: TbWorldWww,
    title: 'Full-Stack Web & SaaS Development',
    description:
      'End-to-end web application and SaaS development with React, TypeScript, Ruby on Rails, and Python — from first architecture decision to production release.',
  },
  {
    icon: TbBrain,
    title: 'AI Integration & Automation',
    description:
      'LLM-powered workflows, AI-assisted engineering, and intelligent automation embedded directly into your product — not bolted on as an afterthought.',
  },
  {
    icon: TbDatabase,
    title: 'Data & Analytics Features',
    description:
      'Analytics dashboards, PostgreSQL query tuning, and natural-language querying over business data — built for products where the data is the value.',
  },
  {
    icon: TbDeviceMobile,
    title: 'Mobile App Development',
    description:
      'Cross-platform apps in Flutter and React Native (Expo) that share a backend with your web product — events, messaging, and live location.',
  },
  {
    icon: TbBug,
    title: 'QA & Test Automation',
    description:
      'Our founder started in QA automation, so tests are part of the work, not an afterthought — test-first APIs, Selenium and Capybara suites, and CI from day one.',
  },
  {
    icon: TbBulb,
    title: 'Product Discovery & Business Analysis',
    description:
      'Structured requirements gathering, scoping, and stakeholder alignment before a single line of code — so the right thing gets built the first time.',
  },
]

function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, inViewConfig)

  return (
    <section id="services" className="w-full bg-background section-padding">
      <div ref={ref} className="container-page">
        <SectionHeader
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          eyebrow="What We Do"
          heading={
            <>
              Focused on What We&apos;ve <span className="text-accent">Actually Done</span>
            </>
          }
          description="No padded list of everything under the sun — just the services we have real, hands-on production experience delivering."
        />

        <motion.ul
          role="list"
          aria-label="Ways we help"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.08)}
          className="mb-10 grid gap-6 border-y border-white/5 py-8 sm:mb-12 md:grid-cols-3 md:gap-8"
        >
          {WAYS_WE_HELP.map(({ icon: Icon, title, description }) => (
            <motion.li key={title} variants={staggerItem} className="flex gap-4">
              <Icon aria-hidden="true" size={24} className="mt-0.5 shrink-0 text-accent" />
              <div className="min-w-0">
                <h3 className="font-heading text-base font-semibold text-white sm:text-lg">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary">{description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <motion.ul
          role="list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={stagger(0.08)}
          className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <motion.li key={title} variants={staggerItem}>
              <Icon aria-hidden="true" size={22} className="text-secondary" />
              <h3 className="mt-3 font-heading text-base font-semibold text-white sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{description}</p>
            </motion.li>
          ))}
        </motion.ul>

        <p className="mt-12 text-sm text-secondary">
          Every project comes with six written commitments, from code ownership to no lock-in.{' '}
          <Link to="/how-we-work" className="font-medium text-white transition-colors hover:text-accent">
            See how we work →
          </Link>
        </p>
      </div>
    </section>
  )
}

export default Services
