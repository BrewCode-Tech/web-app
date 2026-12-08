// Single source of truth for facts about the company that appear across pages.
// Anything marked TODO(content) is a placeholder the founder must confirm
// before it goes live — search the codebase for "TODO(content)".

export const SITE_URL = 'https://brewcodetech.com'
export const COMPANY_NAME = 'Brew Code Tech'

export const CAL_BOOKING_URL = 'https://cal.com/brewcode-tech/30min'

// Forwarded to Gmail by Cloudflare Email Routing (README → Hosting, step 4).
// Set that up before this site goes live, or mail to this address bounces.
export const CONTACT_EMAIL = 'hello@brewcodetech.com'

export const LOCATION = 'India'

export const GITHUB_URL = 'https://github.com/BrewCode-Tech'

/**
 * When the case studies and products were last reviewed (ISO date). Shown as "Last updated"
 * on case study pages and sent to search engines, so bump it only when that content changes.
 */
export const CONTENT_UPDATED = '2026-12-08'

/**
 * Hours we are reliably online, in IST (UTC+5:30, no daylight saving).
 * Drives the timezone-overlap widget. Use 24h numbers; fractional hours are fine (21.5 = 9:30 PM).
 */
export const WORK_HOURS_IST = { start: 14, end: 23 }

export interface Founder {
  name: string
  title: string
  /** Path under /public, e.g. '/founder.jpg'. Leave empty to show initials. */
  photo: string
  linkedin: string
  github: string
  note: string
}

export const FOUNDER: Founder = {
  name: 'Mathivanan S',
  title: 'Founder & CEO',
  photo: '/founder.jpg',
  linkedin: 'https://www.linkedin.com/in/mathi-s/',
  github: 'https://github.com/mathi1322',
  note: "I started Brew Code Tech to build software people rely on, for our clients and in our own products. I scope the work, write the code, and stay accountable for every release. When a project needs more hands, I bring in engineers I've vetted and lead them myself.",
}

export interface Testimonial {
  quote: string
  name: string
  role: string
}

// Real quotes only. The section is hidden while this is empty.
// These are LinkedIn recommendations for the founder from work BEFORE Brew Code Tech (Nov 2026),
// excerpted word for word ("…" marks a cut). They are not Brew Code Tech client testimonials,
// and the section copy says so. Client companies stay unnamed. Add Brew Code Tech client quotes
// here as they come in, and update the section heading in Testimonials.tsx then.
export const RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/mathi-s/details/recommendations/'

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Mathi consistently produced excellent work that significantly contributed to our goals. They demonstrated a deep understanding of our project needs and always delivered high-quality, impactful results. … Their ability to handle every detail with care and clear communication made our partnership incredibly seamless.',
    name: 'Josh Taylor',
    role: 'Project & Product Leader · US client-side lead on the bid management platform',
  },
  {
    quote:
      'He was someone I could depend on to take ownership of his work, work through challenges, and deliver results. … I would highly recommend him to any organization looking for a skilled, dependable, and hardworking software engineer with a strong understanding of software quality.',
    name: 'James Butler',
    role: 'Director, QA Engineering · Managed Mathi directly on the social media analytics platform',
  },
  {
    quote:
      'What stands out about Mathivanan is the ability to think strategically while still moving fast. They’re a go-getter who isn’t afraid to take bold decisions, step up, and take ownership.',
    name: 'Robinson Ponraj',
    role: 'Full Stack & Data Systems · Senior engineer at the founder’s previous company',
  },
]

export interface Source {
  label: string
  url: string
}

/**
 * Cost comparison shown on the home page. Every figure is sourced — when you
 * update a number, update its source and `asOf` with it. Review yearly.
 * Set `brewMonthlyUsd` to null to hide the section.
 */
export const COST_COMPARISON: {
  brewMonthlyUsd: number | null
  hoursPerDay: number
  /** Average working days per month (≈ 260 working days / 12). */
  workingDaysPerMonth: number
  asOf: string
  usInHouse: {
    /** Median annual wage, software developers (BLS OEWS, May 2025). */
    medianAnnualWageUsd: number
    /** Wages as a share of employer cost, full-time private-industry workers (BLS ECEC, June 2026). */
    wageShareOfEmployerCost: number
    /** A US full-time day, used to match hours with ours. */
    hoursPerDay: number
    sources: Source[]
  }
  indiaAgency: {
    /** Typical hourly rates Indian offshore agencies bill for senior developers. */
    hourlyLowUsd: number
    hourlyHighUsd: number
    sources: Source[]
  }
} = {
  brewMonthlyUsd: null,
  hoursPerDay: 7,
  workingDaysPerMonth: 21.7,
  asOf: 'October 2026',
  usInHouse: {
    medianAnnualWageUsd: 135_980,
    wageShareOfEmployerCost: 0.685,
    hoursPerDay: 8,
    sources: [
      {
        label: 'US Bureau of Labor Statistics — Software Developers, median pay (May 2025)',
        url: 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm',
      },
      {
        label: 'US Bureau of Labor Statistics — Employer Costs for Employee Compensation (June 2026)',
        url: 'https://www.bls.gov/news.release/ecec.nr0.htm',
      },
    ],
  },
  indiaAgency: {
    hourlyLowUsd: 25,
    hourlyHighUsd: 60,
    sources: [
      { label: 'Uvik — Offshore developer rates by country (2026)', url: 'https://uvik.net/blog/offshore-software-development-rates-by-country/' },
      { label: 'Gmware — Offshore software development rates (2026)', url: 'https://gmware.com/blog/offshore-software-development-rates/' },
      { label: 'Techvinta — Cost to hire a software engineer in India (2026)', url: 'https://techvinta.com/blog/offshore-software-development-rates-india-2026' },
    ],
  },
}
