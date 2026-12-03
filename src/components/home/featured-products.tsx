import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { CategoryTile } from "@/components/shared/category-tile"
import { ProductCard } from "@/components/shared/product-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getProductCategories, productCategoryDefinitions } from "@/features/products/categories"
import { getProductCount, getProductSummaries } from "@/features/products/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

const PRODUCTS_PER_GROUP = 4

const featuredCategories = productCategoryDefinitions.filter((category) => category.featured)

export async function FeaturedProducts() {
  const locale = await getTypedLocale()
  const t = await getTranslations("FeaturedProducts")
  // Featured categories (the main product lines) lead the row, in their declared order.
  const categories = getProductCategories(locale).sort((a, b) => Number(b.featured) - Number(a.featured))
  const categoryCounts = await Promise.all(
    categories.map((category) => getProductCount({ locale, category: category.code }))
  )

  const groups = await Promise.all(
    featuredCategories.map(async (category) => ({
      categorySlug: category.slug[locale],
      label: category.name[locale],
      products: await getProductSummaries({
        locale,
        category: category.code,
        limit: PRODUCTS_PER_GROUP,
      }),
    }))
  )

  return (
    <section aria-labelledby="featured-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-10">
        <div data-reveal className="flex flex-col gap-2 border-b-2 border-primary pb-2.5">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            {t("eyebrow")}
          </span>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-title" className="text-2xl font-bold md:text-[2rem]">
              {t("title")}
            </h2>
            <Link
              href="/san-pham"
              className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              {t("viewAllProducts")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-7">
          {categories.map((category, index) => (
            <li
              key={category.slug}
              data-reveal
              style={revealDelay(index, 60)}
              className="w-28 shrink-0 sm:w-auto"
            >
              <CategoryTile category={category} count={categoryCounts[index]} />
            </li>
          ))}
        </ul>

        <Tabs defaultValue={groups[0].categorySlug} className="gap-6">
          <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h3 className="text-xl font-bold md:text-2xl">{t("mostChosen")}</h3>
            <TabsList>
              {groups.map((group) => (
                <TabsTrigger key={group.categorySlug} value={group.categorySlug}>
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {groups.map((group) => (
            // forceMount keeps every tab's links in the HTML for crawlers
            <TabsContent
              key={group.categorySlug}
              value={group.categorySlug}
              forceMount
              className="data-[state=inactive]:hidden"
            >
              <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
                {group.products.map((product, index) => (
                  <li key={product.slug} data-reveal style={revealDelay(index)}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex justify-center">
                <Button asChild variant="outline" size="lg" className="h-10 px-5">
                  <Link href={routes.category(group.categorySlug)}>
                    {t("viewAllInCategory", { category: group.label })}
                    <ArrowRightIcon data-icon="inline-end" />
                  </Link>
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
