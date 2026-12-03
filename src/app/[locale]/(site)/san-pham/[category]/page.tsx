import { Link } from "@/i18n/navigation"
import { notFound } from "next/navigation"
import { ArrowRightIcon, ChevronRightIcon, ListFilterIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { JsonLd } from "@/components/seo/json-ld"
import { CategorySidebar } from "@/components/shared/category-sidebar"
import { Pagination } from "@/components/shared/pagination"
import { PageHeader } from "@/components/shared/page-header"
import { ProductCard } from "@/components/shared/product-card"
import { QuoteForm } from "@/components/home/quote-form"
import { getProductCategory, getProductCategoryNav, siteConfig } from "@/config/site"
import { productCategoryDefinitions } from "@/features/products/categories"
import { getProductCount, getProductSummaries } from "@/features/products/queries"
import type { CategorySummary } from "@/features/products/schema"
import { getTypedLocale } from "@/i18n/get-locale"
import { routing } from "@/i18n/routing"
import { cn } from "@/lib/utils"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo"
import type { FaqItem } from "@/types/common"
import type { Locale } from "@/types/i18n"

/*
 * EXAMPLE: how a new page plugs into the SEO kit.
 *   1. generateStaticParams  → prerendered HTML for every category, each locale
 *   2. generateMetadata      → createMetadata() gives title, description, canonical, OG
 *   3. <Breadcrumbs>         → visible breadcrumb + BreadcrumbList JSON-LD
 *   4. <JsonLd>              → page-specific schema (ItemList, FAQPage)
 *   5. sitemap.ts            → already lists these URLs (from productCategories)
 */

/** Category pages are static (categories are not stored in the database). */
type CategoryPageContent = {
  intro: string
  faqs: FaqItem[]
  /** Overrides the default `<title>`; falls back to the category name. */
  title?: string
}

/** Products shown per page (design-spec "CategoryPage" grid). */
const PAGE_SIZE = 6

/** Editorial copy per category (business-provided intro/FAQ text, not product data). */
async function getCategoryContent(category: CategorySummary): Promise<CategoryPageContent> {
  const t = await getTranslations("CategoryPage")
  return {
    intro: t("introPlaceholder"),
    faqs: [
      { question: t("faqPrice", { category: category.name }), answer: t("faqPlaceholderAnswer") },
      { question: t("faqSuitability", { category: category.name }), answer: t("faqPlaceholderAnswer") },
      { question: t("faqMaintenance"), answer: t("faqPlaceholderAnswer") },
    ],
    title: t("titleTag", { category: category.name }),
  }
}

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its category, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    productCategoryDefinitions.map((category) => ({ locale, category: category.slug[locale] }))
  )
}

export async function generateMetadata({ params }: PageProps<"/[locale]/san-pham/[category]">) {
  const { category: slug } = await params
  const locale = await getTypedLocale()
  const category = getProductCategory(slug, locale)
  if (!category) return {}

  const { title } = await getCategoryContent(category)
  return createMetadata({
    title: title ?? category.name,
    description: category.description,
    path: routes.category(category.slug),
  })
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/[locale]/san-pham/[category]">) {
  const { category: slug } = await params
  const { page: pageParam } = await searchParams
  const locale: Locale = await getTypedLocale()
  const category = getProductCategory(slug, locale)
  if (!category) notFound()

  const t = await getTranslations("CategoryPage")
  const tNav = await getTranslations("Nav")
  const tSidebar = await getTranslations("CategorySidebar")
  const productCategoryNav = getProductCategoryNav(locale)

  const { intro, faqs } = await getCategoryContent(category)
  const path = routes.category(category.slug)

  const totalCount = await getProductCount({ locale, category: category.code })
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, Number(pageParam) || 1), totalPages)
  const pageProducts = await getProductSummaries({
    locale,
    category: category.code,
    page: currentPage,
    pageSize: PAGE_SIZE,
  })
  const areaOptions = [tSidebar("areaOptions.0"), tSidebar("areaOptions.1"), tSidebar("areaOptions.2")]
  const sortOptions = [t("sortNewest"), t("sortPowerAscending")]

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("products"), path: "/san-pham" },
          { name: category.name, path },
        ]}
        eyebrow={tNav("products")}
        // One H1 per page, containing the category's primary keyword
        title={category.name}
        description={intro}
        actions={
          <a
            href={siteConfig.contact.hotlineHref}
            className="hidden items-center gap-2 rounded-xl bg-gold px-5 py-3.5 font-bold text-gold-foreground sm:flex"
          >
            {t("ctaConsult")}
          </a>
        }
      />

      <div className="-mt-px no-scrollbar flex gap-2 overflow-x-auto border-b bg-card px-4 py-3 lg:hidden">
        {productCategoryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.href === path ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
              item.href === path
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground"
            )}
          >
            {item.title}
          </Link>
        ))}
      </div>

      <div className="container-page grid grid-cols-1 gap-8 py-16 lg:grid-cols-[260px_1fr]">
        <div className="order-last lg:order-first">
          <CategorySidebar activeHref={path} showFilter />
        </div>

        <div className="flex flex-col gap-6">
          <div className="hidden flex-wrap items-center justify-between gap-3 border-b pb-3 text-sm text-muted-foreground sm:flex">
            <p>{t("foundCount", { count: totalCount })}</p>
            <label className="flex items-center gap-2">
              {t("sortLabel")}
              <select className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm">
                {sortOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2.5 text-sm lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 flex-1 gap-1.5 text-sm font-semibold">
                  <ListFilterIcon className="size-4" aria-hidden />
                  {tSidebar("filterTitle")}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>{tSidebar("filterTitle")}</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-5 p-4 pt-0">
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">{tSidebar("areaLegend")}</legend>
                    {areaOptions.map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">{tSidebar("operationLegend")}</legend>
                    {[tSidebar("operationOptions.0"), tSidebar("operationOptions.1")].map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                  <Button type="button" className="h-11">
                    {tSidebar("filterSubmit")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 flex-1 gap-1.5 text-sm font-semibold">
                  <ArrowRightIcon className="size-4 -rotate-90" aria-hidden />
                  {t("sortNewest")}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>{t("sortLabel")}</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col p-4 pt-0 text-sm">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="rounded-lg px-3 py-2.5 text-left hover:bg-accent"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {pageProducts.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3">
              {pageProducts.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{t("noProductsYet")}</p>
          )}

          <Pagination basePath={path} totalPages={totalPages} currentPage={currentPage} />

          <div className="flex flex-col items-start gap-3 rounded-xl bg-brand-dark p-5 text-brand-dark-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="font-bold">{t("rentalCtaTitle")}</p>
            <Link
              href={routes.rental()}
              className="flex items-center gap-1.5 font-semibold text-gold hover:underline"
            >
              {t("rentalCtaLink")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>

          {/* Long-form SEO content, server-rendered */}
          <section aria-labelledby="category-about" className="flex flex-col gap-4 rounded-xl border p-6">
            <h2 id="category-about" className="flex items-center gap-2.5 text-xl font-bold">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              {t("whatIsTitle", { category: category.name })}
            </h2>
            <p className="text-muted-foreground">{t("seoContentPlaceholder")}</p>

            <h2 className="mt-2 flex items-center gap-2.5 text-xl font-bold">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              {t("faqTitle")}
            </h2>
            {/* Native <details>: answers stay in the HTML for crawlers, works without JS */}
            <div className="flex flex-col divide-y">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-brand-dark">
                    <ChevronRightIcon
                      className="size-4 shrink-0 transition-transform group-open:rotate-90"
                      aria-hidden
                    />
                    {faq.question}
                  </summary>
                  <p className="pt-2 pl-6 text-sm text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <Card id="bao-gia" className="scroll-mt-20 border-2 border-primary lg:hidden">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-brand-dark">{t("quoteCardTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <QuoteForm productName={category.name} />
            </CardContent>
          </Card>
        </div>
      </div>

      <JsonLd
        data={[
          itemListJsonLd(
            pageProducts.map((p) => ({ name: p.name, path: routes.product(p.categorySlug, p.slug) }))
          ),
          faqJsonLd(faqs),
        ]}
      />
    </>
  )
}
