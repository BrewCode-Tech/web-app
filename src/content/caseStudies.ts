import type { IconType } from 'react-icons'
import { TbBrain, TbBuildingSkyscraper, TbChartDots, TbDeviceMobile } from 'react-icons/tb'

export interface CaseStudyResult {
  metric: string
  label: string
}

export interface FlowStep {
  label: string
  detail?: string
}

export interface CaseStudy {
  slug: string
  icon: IconType
  title: string
  sector: string
  /** Who did the work and in what role — e.g. "Founder, as Lead Full Stack Developer". */
  role: string
  /** One line for cards. */
  summary: string
  /** The headline number shown on cards. */
  highlight: CaseStudyResult
  challenge: string
  approach: string[]
  results: CaseStudyResult[]
  stack: string[]
  status?: string
  /** Left-to-right system flow for the "How it fits together" diagram. Facts only. */
  flow: FlowStep[]
  flowNote?: string
}

// The founder's own prior work as an employee of Drylogic Solutions (Feb 2021 – Jul 2026),
// on US client products. These are NOT Brew Code Tech client engagements, and the copy must
// say so. Every figure must match the founder's portfolio (mathi_portfolio/src/content/profile.ts);
// change both together. Client names are withheld. To add a project, append an entry —
// the /work index, its detail page, and the sitemap pick it up.
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'ai-sales-automation',
    icon: TbBrain,
    title: 'AI Sales Outreach Platform',
    sector: 'Sales tech · AI',
    role: 'Founder, as Senior Full Stack Engineer',
    summary:
      'Personalised AI email campaigns at 1,000–1,500 sends a day, scheduled so no mailbox lands in spam.',
    highlight: { metric: '1,000–1,500', label: 'AI-written emails sent a day' },
    challenge:
      'A US sales outreach platform needed every email researched and written for its recipient, then sent from each customer’s pool of mailboxes on that customer’s schedule — with follow-ups that stop the moment a lead replies, and without any mailbox getting flagged as spam.',
    approach: [
      'Built personalised email generation: Perplexity researches each lead, ChatGPT writes the email from that research and the campaign brief.',
      'Designed the send scheduler: at most 50 emails per mailbox per day, only on each customer’s chosen send days, with their chosen follow-up gaps.',
      'Cancelled a lead’s queued follow-up automatically as soon as they replied.',
      'Built the background job system for continuous delivery, a campaign analytics page, Stripe payments and the EmailEngine mailbox integration.',
    ],
    results: [
      { metric: '1,000–1,500', label: 'Personalised emails a day' },
      { metric: '~40', label: 'Mailboxes across 4 customer accounts' },
      { metric: '50/day', label: 'Hard cap per mailbox to protect deliverability' },
      { metric: 'Auto', label: 'Follow-ups cancelled when a lead replies' },
    ],
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'OpenAI', 'Perplexity', 'Stripe', 'EmailEngine'],
    flow: [
      { label: 'Research', detail: 'Perplexity, per lead' },
      { label: 'Write', detail: 'ChatGPT, personalised' },
      { label: 'Schedule', detail: '≤50 per mailbox a day' },
      { label: 'Follow up', detail: 'Cancelled on reply' },
      { label: 'Analytics', detail: 'Sent · remaining · replies' },
    ],
  },
  {
    slug: 'bid-management-platform',
    icon: TbBuildingSkyscraper,
    title: 'Bid Management Platform',
    sector: 'Procurement · Enterprise',
    role: 'Founder, as Lead Full Stack Developer',
    summary:
      'Led a team of 4 engineers integrating 4 ERP partners through secure APIs and Kafka, for a US platform where agencies and vendors track bids.',
    highlight: { metric: '4 ERP partners', label: 'Integrated, inbound and outbound' },
    challenge:
      'A US bid management platform needed two-way integrations with ERP partners, new authentication, and an upgrade of its AI services — delivered into a live product by a team split between the US and India.',
    approach: [
      'Anchored the project, leading 4 engineers (3 senior developers and 1 lead automation engineer) and acting as the technical link between the US and India teams.',
      'Researched each new area before the team started (ERP data flows, Kafka, Stytch auth), turned it into a technical plan, and owned sprint planning and releases.',
      'Integrated 4 ERP partners, inbound and outbound, through secure APIs and Kafka-based event-driven messaging.',
      'Led the migration of the AI services from the OpenAI Assistants API to the Responses API.',
      'Set engineering standards for code review, testing, performance and security, and onboarded and mentored new engineers.',
    ],
    results: [
      { metric: '4', label: 'ERP partners integrated, inbound and outbound' },
      { metric: '4', label: 'Engineers led across the US–India team' },
      { metric: 'Responses API', label: 'AI services moved off the Assistants API' },
    ],
    stack: ['Kafka', 'Stytch', 'OpenAI Responses API', 'REST APIs', 'Team leadership'],
    flow: [
      { label: 'ERP partners', detail: '4, inbound and outbound' },
      { label: 'Secure APIs', detail: 'Stytch auth' },
      { label: 'Kafka', detail: 'Event-driven messaging' },
      { label: 'Bid platform', detail: 'Agencies and vendors' },
    ],
  },
  {
    slug: 'social-media-analytics-platform',
    icon: TbChartDots,
    title: 'Social Media Analytics Platform',
    sector: 'Marketing analytics · SaaS',
    role: 'Founder, as Full Stack Engineer',
    summary:
      'Data visualisation features for global brands on a premium analytics platform, with SQL tuning that made dashboards load over 40% faster.',
    highlight: { metric: '40%+', label: 'Faster data visualisations' },
    challenge:
      'A premium US social media analytics platform served global brands that needed rich dashboards over large volumes of social data — while a legacy codebase made new features slow to build and some views slow to load.',
    approach: [
      'Built data visualisation features: follower demographics dashboards, a virtualised data table, and a tag manager for categorising brand posts and videos.',
      'Optimised PostgreSQL queries behind the visualisations.',
      'Moved legacy code to a new Ruby on Rails architecture, adding models and fixing production bugs.',
      'Built REST APIs and integrated external social data providers, working test-first.',
      'Earlier, as a QA engineer on the same product, built reusable test helpers the team adopted, cutting test-writing time by about 30%.',
    ],
    results: [
      { metric: '40%+', label: 'Faster data visualisations after SQL tuning' },
      { metric: '~30%', label: 'Less time writing automated tests' },
      { metric: 'Test-first', label: 'REST APIs and data-provider integrations' },
    ],
    stack: ['React', 'TypeScript', 'Ruby on Rails', 'PostgreSQL', 'Mixpanel', 'Capybara', 'Selenium'],
    flow: [
      { label: 'Social data providers', detail: 'External APIs' },
      { label: 'Rails APIs', detail: 'Test-first' },
      { label: 'PostgreSQL', detail: 'Tuned queries' },
      { label: 'React dashboards', detail: '40%+ faster' },
    ],
  },
  {
    slug: 'social-events-reviews-platform',
    icon: TbDeviceMobile,
    title: 'Business Discovery & Reviews Platform',
    sector: 'Consumer · Local discovery',
    role: 'Founder, as Senior Full Stack Engineer',
    summary:
      'Web platform and React Native app for finding local businesses, reviewing them and planning meetups, with caching that cut Google Maps calls.',
    highlight: { metric: '~30–40%', label: 'Fewer Maps API calls (estimated)' },
    challenge:
      'A US consumer platform for discovering local businesses, reviewing them and meeting up with friends relied on Google Places, where every call costs money and the terms limit how long results can be stored.',
    approach: [
      'Built the web platform end to end: location search over Google Places, listings, user reviews, save and share, and meeting scheduling.',
      'Designed a database-first cache for Places results with a 30-day TTL and a cleanup job, in line with the Google Maps terms.',
      'Built the React Native companion app for events, messaging, friend connections and live location sharing.',
    ],
    results: [
      { metric: '~30–40%', label: 'Fewer Maps API calls on repeat searches (estimated)' },
      { metric: '30-day', label: 'Cache TTL with automatic cleanup' },
      { metric: 'Web + mobile', label: 'Next.js platform and Expo app' },
    ],
    stack: ['Next.js', 'Supabase', 'React Native (Expo)', 'AWS Amplify', 'Google Places API'],
    flow: [
      { label: 'Web & mobile apps', detail: 'Search · reviews · events' },
      { label: 'Database cache', detail: '30-day TTL' },
      { label: 'Google Places', detail: 'Only on a cache miss' },
    ],
  },
]

export function findCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug)
}
