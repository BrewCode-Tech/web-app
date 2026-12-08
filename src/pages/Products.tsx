import CtaBanner from '../components/CtaBanner'
import OwnProducts from '../components/OwnProducts'
import Seo from '../components/Seo'
import { COMPANY_NAME, CONTENT_UPDATED, SITE_URL } from '../content/company'
import { PRODUCTS } from '../content/products'

// Tells search engines and AI assistants these are software products we built.
const PRODUCTS_JSON_LD = PRODUCTS.filter((product) => !product.upcoming).map((product) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: product.title,
  description: `${product.summary} ${product.details}`,
  applicationCategory: product.category ?? 'BusinessApplication',
  operatingSystem: product.platform ?? 'Web',
  ...(product.url && { url: product.url }),
  dateModified: CONTENT_UPDATED,
  creator: { '@type': 'Organization', name: COMPANY_NAME, url: SITE_URL },
}))

export function Component() {
  return (
    <>
      <Seo
        path="/products"
        title="Our Products"
        description="Software products we've designed and built ourselves — MyCircle360 for communities, AI search visibility, document AI for bills and invoices, and OCR exam checking."
        jsonLd={PRODUCTS_JSON_LD}
      />
      <OwnProducts asPage />
      <CtaBanner />
    </>
  )
}
