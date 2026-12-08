import CostCompare from '../components/CostCompare'
import CtaBanner from '../components/CtaBanner'
import Founder from '../components/Founder'
import Hero from '../components/Hero'
import OwnProducts from '../components/OwnProducts'
import Portfolio from '../components/Portfolio'
import ProofStrip from '../components/ProofStrip'
import Seo from '../components/Seo'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'

export function Component() {
  return (
    <>
      <Seo
        path="/"
        title="Brew Code Tech — Software Development & SaaS Products"
        description="We build web and mobile apps, add features to existing platforms, and maintain them. We also build and run our own SaaS products, including MyCircle360. Founder-led, based in India. Book a free 30-minute call."
      />
      <Hero />
      <ProofStrip />
      <OwnProducts teaser />
      <Services />
      <Portfolio limit={3} />
      <Founder />
      <Testimonials />
      <CostCompare />
      <CtaBanner />
    </>
  )
}
