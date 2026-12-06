import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { SectionHeading } from "@/components/home/section-heading"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { getProductCategories } from "@/features/products/categories"
import { getTypedLocale } from "@/i18n/get-locale"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

/** One representative image per showcased category code (homepage preview only —
 * the full 7-category browser lives on /san-pham). */
const CATEGORY_IMAGE_BY_CODE: Record<string, string> = {
  MULTI_DISC_SCREW_PRESS: "/brand/site/product-screw-press.jpg",
  BELT_FILTER_PRESS: "/brand/site/product-belt-filter-press.jpg",
  SUPER_SHALLOW_DAF: "/brand/site/product-daf-super-shallow.jpg",
  FINE_SCREEN: "/brand/site/product-fine-screen.jpg",
}
const SHOWCASE_CODES = Object.keys(CATEGORY_IMAGE_BY_CODE)

export async function FeaturedProducts() {
  const locale = await getTypedLocale()
  const t = await getTranslations("FeaturedProducts")
  const tCommon = await getTranslations("Common")
  const categories = getProductCategories(locale)
  const showcase = SHOWCASE_CODES.map((code) => categories.find((category) => category.code === code)).filter(
    (category) => category !== undefined
  )

  return (
    <section aria-labelledby="featured-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-11">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} headingId="featured-title" />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {showcase.map((category, index) => (
            <li
              key={category.code}
              data-reveal
              suppressHydrationWarning
              style={revealDelay(index, 80)}
              className="flex flex-col overflow-hidden rounded-md border border-[#D3DCE6] bg-white"
            >
              <Link href={routes.category(category.slug)} className="block overflow-hidden">
                <ImagePlaceholder label={category.name} src={CATEGORY_IMAGE_BY_CODE[category.code]} className="aspect-[4/3] rounded-none" />
              </Link>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <h3 className="text-lg font-extrabold text-primary uppercase">{category.name}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                <Link
                  href={routes.category(category.slug)}
                  className="flex items-center gap-2 pt-1 text-sm font-bold text-primary"
                >
                  {tCommon("readMore")}
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <Link
          href="/san-pham"
          className="mx-auto flex items-center gap-2 rounded border-2 border-primary px-7 py-3.5 text-sm font-bold tracking-wide text-primary uppercase hover:bg-primary hover:text-primary-foreground"
        >
          {t("viewAllProducts")}
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
