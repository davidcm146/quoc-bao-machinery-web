import { AboutSection } from "@/components/home/about-section"
import { ContactCta } from "@/components/home/contact-cta"
import { FeaturedProducts } from "@/components/home/featured-products"
import { Hero } from "@/components/home/hero"
import { IndustriesGrid } from "@/components/home/industries-grid"
import { NewsHighlight } from "@/components/home/news-highlight"
import { PartnersMarquee } from "@/components/home/partners-marquee"
import { ProcessSteps } from "@/components/home/process-steps"
import { RentalPromo } from "@/components/home/rental-promo"
import { StatsBand } from "@/components/home/stats-band"
import { TrustStrip } from "@/components/home/trust-strip"
import { JsonLd } from "@/components/seo/json-ld"
import { siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata, websiteJsonLd } from "@/lib/seo"

export async function generateMetadata() {
  return createMetadata({
    locale: await getTypedLocale(),
    // Homepage uses the root default title (brand first), so no `title` here.
    description: siteConfig.description,
    path: "/",
  })
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutSection />
      <StatsBand />
      <FeaturedProducts />
      <RentalPromo />
      <IndustriesGrid />
      <PartnersMarquee />
      <ProcessSteps />
      <NewsHighlight />
      <ContactCta />
      <JsonLd data={websiteJsonLd()} />
    </>
  )
}
