import type { IconType } from 'react-icons'
import { TbBallFootball, TbChecklist, TbReceipt, TbSearch, TbUsersGroup } from 'react-icons/tb'
import type { Screen } from '../components/DeviceFrame'

export interface Product {
  icon: IconType
  title: string
  /** A few words on what kind of product it is. */
  kind: string
  /** One plain-English line: what it does for the person using it. */
  summary: string
  /** How it works, in everyday words. */
  details: string
  stack: string[]
  /** Public link to try the product. Leave out while it isn't publicly available. */
  url?: string
  /** Full-width card with the feature list. Use for the lead product. */
  featured?: boolean
  /** Not built or not named yet: full-width card, left out of search-engine data. */
  upcoming?: boolean
  /** Where the product is today, e.g. "In testing, launching soon". Keep it true. */
  status?: string
  /** Product logo under /public, shown instead of the icon. */
  logo?: string
  /** Real screenshots, made-up data only. Phone screens on the featured card, one web screen on the others. */
  screens?: Screen[]
  /** Short list of what people can do with it. Shown on the featured card. */
  features?: string[]
  /** Button that opens an email to us. Use while there is no public link. */
  contact?: { label: string; subject: string }
  /** schema.org applicationCategory. Defaults to BusinessApplication. */
  category?: string
  /** Where it runs, for search engines. Defaults to Web. */
  platform?: string
}

// Products we designed and built ourselves. Descriptions only — no metrics or
// claims beyond what each product does. To add one, append an entry.
export const PRODUCTS: Product[] = [
  {
    icon: TbUsersGroup,
    logo: '/products/mycircle360.svg',
    title: 'MyCircle360',
    kind: 'SaaS · Mobile app + web portal',
    status: 'In testing, launching soon',
    featured: true,
    summary: 'One private app for your residential society, club, college, or alumni group.',
    details:
      'Members keep up with their community on their phone. Committees run it from the app or a web portal: approving members, posting notices, and tracking who has paid. Each community is separate, and only its members can see what is inside. Free for members, with no ads.',
    features: [
      'Announcements that don’t get lost in a chat',
      'A feed for posts, photos, and polls',
      'Events with RSVPs, waitlists, and reminders',
      'Find members by skill, and local services they recommend',
      'Direct and group chats, with voice messages',
      'Dues and requests, tracked until they’re done',
    ],
    stack: ['Flutter', 'Next.js', 'Supabase', 'PostgreSQL'],
    screens: [
      { src: '/products/mycircle360-people.webp', alt: 'MyCircle360 member directory, with the admins first and a search by name or profession', width: 540, height: 1174 },
      { src: '/products/mycircle360-events.webp', alt: 'MyCircle360 events list with Annual Day celebrations and Sunday morning yoga', width: 540, height: 1174 },
      { src: '/products/mycircle360-services.webp', alt: 'MyCircle360 list of local services recommended by neighbours', width: 540, height: 1174 },
    ],
    contact: { label: 'Ask for early access', subject: 'MyCircle360 early access' },
    category: 'SocialNetworkingApplication',
    platform: 'Android, iOS, Web',
  },
  {
    icon: TbSearch,
    title: 'CiteCheck',
    kind: 'Web tool · AI search visibility',
    summary: 'Shows whether your website gets cited when people ask AI assistants about what you sell.',
    details:
      'It asks an AI search engine the questions your buyers would ask, records which websites get cited, and checks whether AI crawlers can read your site. Then it compares your pages with the ones that won and gives you a ranked list of fixes. Run it again after changes to see what moved.',
    stack: ['Python', 'FastAPI', 'LLMs', 'Web search APIs'],
    screens: [{ src: '/products/citecheck.webp', alt: 'CiteCheck report with a visibility score and a ranked list of fixes', width: 1000, height: 750 }],
    url: 'https://citecheck-ysjl.onrender.com/',
  },
  {
    icon: TbReceipt,
    title: 'BillCheck',
    kind: 'Web app · Document AI',
    summary: 'Upload a bill as a PDF, photo, or Word file and get its details back as clean, structured data.',
    details:
      'It pulls out the vendor, invoice number and dates, line items, taxes (including GST splits), and totals, then checks the numbers add up. If anything looks wrong, a second AI model takes another pass before you review and correct the result. Works on desktop and phone, including straight from the camera.',
    stack: ['Next.js', 'FastAPI', 'Supabase', 'OpenAI', 'Claude'],
    screens: [{ src: '/products/billcheck.webp', alt: 'BillCheck showing an invoice next to the details it extracted', width: 1200, height: 900 }],
  },
  {
    icon: TbChecklist,
    title: 'ScoreCheck',
    kind: 'Web tool · OCR',
    summary: "Scores a candidate's exam responses against the official answer key — even when the questions are shuffled.",
    details:
      'Upload the scanned answer key with hand-ticked answers and the candidate\'s response sheet. It reads the scan, matches every question across the two documents by its text, works out which option was ticked, and calculates the score. Anything it is unsure about is flagged for a person to review first.',
    stack: ['Python', 'FastAPI', 'Tesseract OCR', 'OpenCV'],
    screens: [{ src: '/products/scorecheck.webp', alt: 'ScoreCheck results with the total marks and every question marked', width: 1000, height: 750 }],
  },
  {
    icon: TbBallFootball,
    title: 'An app for sports clubs and academies',
    kind: 'SaaS · Mobile app',
    status: 'Coming next',
    upcoming: true,
    summary: 'One place for a club or academy to run its day-to-day, and for players to find clubs and games.',
    details: 'We’re talking to clubs and academies now, so the first version solves the problems they really have.',
    stack: [],
    contact: { label: 'Run a club? Talk to us', subject: 'Sports club app' },
  },
]
