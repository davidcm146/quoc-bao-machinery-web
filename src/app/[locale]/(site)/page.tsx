import { AboutSection } from "@/components/home/about-section"
import { ContactCta } from "@/components/home/contact-cta"
import { FeaturedProducts } from "@/components/home/featured-products"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { Hero } from "@/components/home/hero"
import { ManufacturingCapability } from "@/components/home/manufacturing-capability"
import { NewsHighlight } from "@/components/home/news-highlight"
import { PartnersMarquee } from "@/components/home/partners-marquee"
import { ServicesGrid } from "@/components/home/services-grid"
import { WhyChooseUs } from "@/components/home/why-choose-us"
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
      <AboutSection />
      <ManufacturingCapability />
      <ServicesGrid />
      <FeaturedProducts />
      <FeaturedProjects />
      <WhyChooseUs />
      <NewsHighlight />
      <PartnersMarquee />
      <ContactCta />
      <JsonLd data={websiteJsonLd()} />
    </>
  )
}
