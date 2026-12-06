import { Link } from "@/i18n/navigation"
import { ArrowRightIcon, SettingsIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { JsonLd } from "@/components/seo/json-ld"
import { CATEGORY_ICON_BY_CODE, CategoryTile } from "@/components/shared/category-tile"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { PageHeader } from "@/components/shared/page-header"
import { ProductCard } from "@/components/shared/product-card"
import { siteConfig } from "@/config/site"
import { getProductCategories, productCategoryDefinitions, type ProductCategoryCode } from "@/features/products/categories"
import { getProductCount, getProductSummaries } from "@/features/products/queries"
import type { ProductSummary } from "@/features/products/schema"
import { getTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"
import type { Locale } from "@/types/i18n"

const PRODUCTS_PER_GROUP = 4

export async function generateMetadata() {
  const t = await getTranslations("ProductsPage")
  return createMetadata({
    locale: await getTypedLocale(),
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription"),
    path: "/san-pham",
  })
}

export default async function ProductCategoriesPage() {
  const t = await getTranslations("ProductsPage")
  const tNav = await getTranslations("Nav")
  const tCommon = await getTranslations("Common")
  const locale: Locale = await getTypedLocale()
  // Featured categories (the main product lines) lead the row, in their declared order.
  const productCategories = getProductCategories(locale).sort((a, b) => Number(b.featured) - Number(a.featured))

  const featuredCodes = new Set<ProductCategoryCode>(
    productCategoryDefinitions.filter((category) => category.featured).map((category) => category.code)
  )
  const mainCategories = productCategories.filter((category) => featuredCodes.has(category.code))
  const accessoryCategories = productCategories.filter((category) => !featuredCodes.has(category.code))

  const categoryCounts = Object.fromEntries(
    await Promise.all(
      productCategories.map(async (category) => [
        category.code,
        await getProductCount({ locale, category: category.code }),
      ])
    )
  ) as Record<string, number>

  const mainCategoryProducts = Object.fromEntries(
    await Promise.all(
      mainCategories.map(
        async (category) =>
          [category.code, await getProductSummaries({ locale, category: category.code, limit: PRODUCTS_PER_GROUP })] as const
      )
    )
  ) as Record<string, ProductSummary[]>

  const compareRows = [
    { criterion: t("compare.rows.0.criterion"), truc: t("compare.rows.0.truc"), bangTai: t("compare.rows.0.bangTai") },
    { criterion: t("compare.rows.1.criterion"), truc: t("compare.rows.1.truc"), bangTai: t("compare.rows.1.bangTai") },
    { criterion: t("compare.rows.2.criterion"), truc: t("compare.rows.2.truc"), bangTai: t("compare.rows.2.bangTai") },
    { criterion: t("compare.rows.3.criterion"), truc: t("compare.rows.3.truc"), bangTai: t("compare.rows.3.bangTai") },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("products"), path: "/san-pham" },
        ]}
        title={t("title")}
        description={t("description", { name: siteConfig.name })}
        image={{ src: "/brand/site/product-screw-press.jpg" }}
      />

      <div className="container-page flex flex-col gap-16 py-16">
        <ul className="mt-12 grid grid-cols-2 overflow-hidden rounded-[18px] bg-card shadow-[0_20px_50px_rgba(0,50,97,.14)] sm:grid-cols-4 lg:grid-cols-7">
          {productCategories.map((category) => (
            <li key={category.slug}>
              <CategoryTile category={category} count={categoryCounts[category.code]} />
            </li>
          ))}
        </ul>

        {mainCategories.map((category) => {
          const Icon = CATEGORY_ICON_BY_CODE[category.code] ?? SettingsIcon
          const path = routes.category(category.slug)
          return (
            <section
              key={category.slug}
              aria-labelledby={`group-${category.slug}`}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-input pb-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-13 shrink-0 items-center justify-center rounded-[14px] bg-primary text-white">
                    <Icon className="size-6.5" strokeWidth={1.9} aria-hidden />
                  </span>
                  <div>
                    <h2 id={`group-${category.slug}`} className="text-xl font-bold text-primary md:text-2xl">
                      {category.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {category.description} ·{" "}
                      <strong className="text-brand-dark">
                        {tCommon("productCount", { count: categoryCounts[category.code] })}
                      </strong>
                    </p>
                  </div>
                </div>
                <Link
                  href={path}
                  className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  {tCommon("viewAll")}
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
                {mainCategoryProducts[category.code].map((product) => (
                  <li key={product.slug}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
              {mainCategoryProducts[category.code].length === 0 && (
                <p className="text-sm text-muted-foreground">{t("noProductsYet")}</p>
              )}
            </section>
          )
        })}

        <section aria-labelledby="accessories-title" className="flex flex-col gap-5">
          <h2 id="accessories-title" className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            {t("accessoriesTitle")}
          </h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {accessoryCategories.map((category) => {
              const Icon = CATEGORY_ICON_BY_CODE[category.code] ?? SettingsIcon
              return (
                <li key={category.slug}>
                  <Link
                    href={routes.category(category.slug)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-input bg-card transition-colors hover:border-primary/30 hover:shadow-md"
                  >
                    <ImagePlaceholder
                      label={t("accessoryImageLabel", { category: category.name })}
                      className="aspect-video rounded-none"
                    />
                    <div className="flex items-center gap-2.5 p-4">
                      <Icon className="size-4.5 shrink-0 text-primary" strokeWidth={1.9} aria-hidden />
                      <div className="flex-1">
                        <strong className="block text-sm group-hover:text-primary">{category.name}</strong>
                        <span className="text-xs text-muted-foreground">
                          {tCommon("productCount", { count: categoryCounts[category.code] })}
                        </span>
                      </div>
                      <ArrowRightIcon className="size-4 text-muted-foreground" aria-hidden />
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="compare-title" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
                <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
                {t("compare.eyebrow")}
              </span>
              <h2 id="compare-title" className="text-2xl font-bold text-primary md:text-[2rem]">
                {t("compare.title")}
              </h2>
              <p className="max-w-xl text-muted-foreground">{t("compare.description")}</p>
            </div>
            <a
              href={siteConfig.contact.hotlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 shrink-0 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground"
            >
              {t("compare.ctaAskEngineer")}
            </a>
          </div>

          <div className="overflow-x-auto rounded-[16px] border border-input">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="bg-brand-dark text-brand-dark-foreground">
                  <th className="px-4.5 py-4 text-left font-semibold">{t("compare.criterionHeader")}</th>
                  <th className="px-4.5 py-4 text-left font-semibold">{t("compare.columnTruc")}</th>
                  <th className="px-4.5 py-4 text-left font-semibold">{t("compare.columnBangTai")}</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, index) => (
                  <tr key={index} className="border-t border-input">
                    <th
                      scope="row"
                      className="w-1/4 bg-surface px-4.5 py-3.5 text-left font-semibold text-brand-dark"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-4.5 py-3.5 text-muted-foreground">{row.truc}</td>
                    <td className="px-4.5 py-3.5 text-muted-foreground">{row.bangTai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <JsonLd
        data={itemListJsonLd(
          productCategories.map((category) => ({ name: category.name, path: routes.category(category.slug) }))
        )}
      />
    </>
  )
}
