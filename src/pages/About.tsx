import About from '../components/About'
import CtaBanner from '../components/CtaBanner'
import Founder from '../components/Founder'
import Network from '../components/Network'
import Seo from '../components/Seo'
import WhyChooseUs from '../components/WhyChooseUs'

export function Component() {
  return (
    <>
      <Seo
        path="/about"
        title="About"
        description="Brew Code Tech is a founder-led software company in India that builds for clients and makes its own SaaS products. You work directly with the engineer building your product, and the team grows only with engineers the founder vets personally."
      />
      <About asPage />
      <Founder />
      <Network />
      <WhyChooseUs />
      <CtaBanner />
    </>
  )
}
