import { notFound } from "next/navigation"
import { Link } from "@/i18n/navigation"
import { CheckIcon, MessageCircleIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd } from "@/components/seo/json-ld"
import { FaqList } from "@/components/shared/faq-list"
import { ProductCard } from "@/components/shared/product-card"
import { QuoteForm } from "@/components/home/quote-form"
import { ProductGallery } from "@/components/product/product-gallery"
import { siteConfig } from "@/config/site"
import { getProductBySlug, getProductPaths, getProductSummaries } from "@/features/products/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { routing } from "@/i18n/routing"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, productJsonLd, productPaths } from "@/lib/seo"
import { parseSpecRows } from "@/lib/specs"

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its product, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export async function generateStaticParams() {
  const paths = await Promise.all(routing.locales.map((locale) => getProductPaths(locale)))
  const params = routing.locales.flatMap((locale, i) =>
    paths[i].map((p) => ({ locale, category: p.categorySlug, slug: p.slug }))
  )
  // Cache Components needs at least one entry; with an empty database (first
  // deploy) a placeholder is used, which the page answers with notFound().
  return params.length > 0 ? params : [{ locale: routing.defaultLocale, category: "_", slug: "_" }]
}

export async function generateMetadata({ params }: PageProps<"/[locale]/san-pham/[category]/[slug]">) {
  const { slug } = await params
  const locale = await getTypedLocale()
  const product = await getProductBySlug(slug, locale)
  if (!product) return {}

  const t = await getTranslations("ProductPage")
  return createMetadata({
    locale,
    title: t("metaTitle", { name: product.name }),
    description: t("metaDescription", { name: product.name, months: siteConfig.warrantyMonths }),
    path: routes.product(product.categorySlug, product.slug),
    paths: productPaths(product.category, product.slugs),
    images: product.images.length > 0 ? product.images.map((image) => ({ url: image.url, alt: image.alt })) : undefined,
  })
}

export default async function ProductPage({ params }: PageProps<"/[locale]/san-pham/[category]/[slug]">) {
  const { slug } = await params
  const locale = await getTypedLocale()
  const product = await getProductBySlug(slug, locale)
  if (!product) notFound()

  const t = await getTranslations("ProductPage")
  const tNav = await getTranslations("Nav")
  const path = routes.product(product.categorySlug, product.slug)
  const specRows = parseSpecRows(product.specifications)

  const related = await getProductSummaries({
    locale,
    category: product.category,
    limit: 4,
    excludeId: product.id,
  })

  const trustPoints = [
    t("trustSurvey"),
    t("trustInstallation"),
    t("trustWarranty", { months: siteConfig.warrantyMonths }),
    t("trustParts"),
  ]

  return (
    <>
      <Breadcrumbs
        items={[
          { name: tNav("home"), path: "/" },
          { name: tNav("products"), path: "/san-pham" },
          { name: product.categoryName, path: routes.category(product.categorySlug) },
          { name: product.name, path },
        ]}
      />

      <div className="container-page flex flex-col gap-10 pb-16">
        <section className="grid gap-7 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:items-start">
          <ProductGallery images={product.images} videos={product.videos} />

          <div className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-2 sm:hidden">
              <Badge variant="secondary" className="bg-accent text-primary">
                {t("inStock")}
              </Badge>
            </div>
            {/* One H1 per page, containing the product's primary keyword */}
            <h1 className="text-2xl leading-tight font-bold md:text-3xl">{product.name}</h1>
            <p className="text-sm font-semibold text-primary">{t("inStock")}</p>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-surface px-4.5 py-3.5">
              <span className="text-sm text-muted-foreground">{t("priceLabel")}</span>
              <strong className="text-2xl text-primary">{t("priceOnRequest")}</strong>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="lg" className="h-12 flex-1 text-base">
                <Link href="#bao-gia">{t("ctaGetQuote")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 flex-1 bg-zalo text-base text-zalo-foreground hover:bg-zalo/85"
              >
                <a href={siteConfig.contact.zaloHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircleIcon data-icon="inline-start" />
                  {t("ctaZaloChat")}
                </a>
              </Button>
            </div>
          </div>

          <aside className="rounded-xl border p-4.5 sm:flex sm:flex-col sm:gap-3.5">
            <a
              href={siteConfig.contact.hotlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden flex-col gap-0.5 rounded-lg bg-primary px-4 py-3.5 text-primary-foreground sm:flex"
            >
              <span className="text-xs text-primary-foreground/80">{t("callConsult")}</span>
              <strong className="text-lg">{siteConfig.contact.hotline}</strong>
            </a>
            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              {trustPoints.map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm sm:gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-primary sm:size-8">
                    <CheckIcon className="size-3.5 sm:size-4" aria-hidden />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </section>

        <nav
          aria-label={t("productContentLabel")}
          className="sticky top-16 z-30 flex overflow-hidden rounded-lg bg-primary font-semibold md:top-28 lg:top-0"
        >
          <a
            href="#mo-ta"
            className="flex-1 bg-brand-dark px-2.5 py-3 text-center text-primary-foreground sm:px-5 sm:py-3.5"
          >
            {t("tabDescription")}
          </a>
          <a
            href="#thong-so"
            className="flex-1 px-2.5 py-3 text-center text-primary-foreground hover:bg-brand-dark/50 sm:px-5 sm:py-3.5"
          >
            <span className="sm:hidden">{t("tabSpecsShort")}</span>
            <span className="hidden sm:inline">{t("tabSpecsFull")}</span>
          </a>
          <a
            href="#hoi-dap"
            className="flex-1 px-2.5 py-3 text-center text-primary-foreground hover:bg-brand-dark/50 sm:px-5 sm:py-3.5"
          >
            {t("tabFaq")}
          </a>
        </nav>

        <section
          id="mo-ta"
          className="flex scroll-mt-32 flex-col gap-3 text-base leading-relaxed text-foreground/80"
        >
          <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            {t("descriptionTitle", { name: product.name })}
          </h2>
          {product.description ? (
            product.description.split("\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : (
            <p className="text-muted-foreground">{t("descriptionPlaceholder")}</p>
          )}
        </section>

        <section id="thong-so" className="flex scroll-mt-32 flex-col gap-3">
          <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            {t("tabSpecsFull")}
          </h2>
          {specRows.length > 0 ? (
            <div className="overflow-hidden rounded-lg border">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-brand-dark text-brand-dark-foreground">
                    <th className="w-2/5 p-3.5 text-left font-bold">{t("specHeaderLabel")}</th>
                    <th className="p-3.5 text-left font-bold">{t("specHeaderValue")}</th>
                  </tr>
                </thead>
                <tbody>
                  {specRows.map((row, index) => (
                    <tr key={index} className="border-b bg-background last:border-0">
                      <th className="p-3.5 text-left font-semibold text-foreground">{row.label}</th>
                      <td className="p-3.5 text-foreground/80">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{t("specsPlaceholder")}</p>
          )}
        </section>

        {product.faqs.length > 0 && (
          <section id="hoi-dap" className="flex scroll-mt-32 flex-col gap-1">
            <h2 className="mb-2 flex items-center gap-2.5 text-xl font-bold md:text-2xl">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              {t("tabFaq")}
            </h2>
            <FaqList items={product.faqs} />
          </section>
        )}

        {related.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2.5">
              <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
                <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
                {t("relatedTitle")}
              </h2>
              <Link
                href={routes.category(product.categorySlug)}
                className="text-sm font-semibold text-primary hover:underline"
              >
                {t("relatedViewAll")}
              </Link>
            </div>
            <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-5">
              {related.map((item) => (
                <li key={`${item.categorySlug}-${item.slug}`} className="w-40 shrink-0 sm:w-auto">
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <Card id="bao-gia" className="scroll-mt-32 border-2 border-primary">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-brand-dark">
              {t("quoteCardTitle", { name: product.name })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <QuoteForm productId={product.id} productName={product.name} />
          </CardContent>
        </Card>
      </div>

      <JsonLd
        data={[
          productJsonLd({
            name: product.name,
            description: t("jsonLdDescription", { name: product.name }),
            path,
            images: product.images.length > 0 ? product.images.map((image) => image.url) : ["/opengraph-image"],
          }),
          ...(product.faqs.length > 0 ? [faqJsonLd(product.faqs)] : []),
        ]}
      />
    </>
  )
}
