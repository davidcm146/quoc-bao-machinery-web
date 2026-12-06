import { Link } from "@/i18n/navigation"
import { HomeIcon, PhoneIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata } from "@/lib/seo"

// Next.js adds `noindex` to 404 responses automatically.
export async function generateMetadata() {
  const t = await getTranslations("NotFoundPage")
  return createMetadata({ locale: await getTypedLocale(), title: t("metaTitle") })
}

/** Catches every `notFound()` call inside `[locale]/(site)` (product, category,
 * article not found…) so it renders translated, inside the SiteHeader/SiteFooter
 * shell from the parent layout. */
export default async function NotFound() {
  const t = await getTranslations("NotFoundPage")

  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold md:text-3xl">{t("title")}</h1>
      <p className="max-w-md text-muted-foreground">{t("description")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="h-11 px-5">
          <Link href="/">
            <HomeIcon data-icon="inline-start" />
            {t("backHome")}
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-11 px-5">
          <a href={siteConfig.contact.hotlineHref} target="_blank" rel="noopener noreferrer">
            <PhoneIcon data-icon="inline-start" />
            {siteConfig.contact.hotline}
          </a>
        </Button>
      </div>
    </main>
  )
}
