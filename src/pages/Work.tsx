import CtaBanner from '../components/CtaBanner'
import Portfolio from '../components/Portfolio'
import Seo from '../components/Seo'

export function Component() {
  return (
    <>
      <Seo
        path="/work"
        title="Founder Experience"
        description="Production systems our founder built for US clients before starting Brew Code Tech — AI sales automation, enterprise ERP integrations, social media analytics, and a local discovery platform."
      />
      <Portfolio asPage />
      <CtaBanner />
    </>
  )
}
