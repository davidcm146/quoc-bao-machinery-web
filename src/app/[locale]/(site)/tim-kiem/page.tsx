import { Suspense } from "react"
import { Link } from "@/i18n/navigation"
import { SearchXIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { ArticleCard } from "@/components/shared/article-card"
import { PageHeader } from "@/components/shared/page-header"
import { ProductCard } from "@/components/shared/product-card"
import { Skeleton } from "@/components/ui/skeleton"
import { getProductCategoryNav } from "@/config/site"
import { searchArticles } from "@/features/articles/queries"
import { searchProducts } from "@/features/products/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("SearchPage")
  return createMetadata({ locale: await getTypedLocale(), title: t("title"), path: "/tim-kiem", noIndex: true })
}

/** Reads `searchParams`, so it renders inside its own Suspense boundary (Cache Components). */
async function SearchResult({ searchParams }: { searchParams: PageProps<"/[locale]/tim-kiem">["searchParams"] }) {
  const { q } = await searchParams
  const query = typeof q === "string" ? q.trim() : ""
  const t = await getTranslations("SearchPage")
  const locale = await getTypedLocale()

  if (!query) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-10 text-center">
        <SearchXIcon className="size-8 text-muted-foreground" aria-hidden />
        <p className="text-muted-foreground">{t("prompt")}</p>
      </div>
    )
  }

  const [products, articles] = await Promise.all([
    searchProducts(query, locale),
    searchArticles(query, locale),
  ])

  if (products.length === 0 && articles.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-10 text-center">
        <SearchXIcon className="size-8 text-muted-foreground" aria-hidden />
        <p className="text-muted-foreground">
          {t.rich("noResults", { query, strong: (chunks) => <strong className="text-brand-dark">{chunks}</strong> })}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      {products.length > 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold">{t("productsHeading", { count: products.length })}</h2>
          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {articles.length > 0 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold">{t("articlesHeading", { count: articles.length })}</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default async function SearchPage({ searchParams }: PageProps<"/[locale]/tim-kiem">) {
  const t = await getTranslations("SearchPage")
  const tNav = await getTranslations("Nav")
  const locale = await getTypedLocale()
  const productCategoryNav = getProductCategoryNav(locale)

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: t("title"), path: "/tim-kiem" },
        ]}
        title={t("title")}
        image={{ src: "/brand/site/factory-exterior.jpg" }}
      />

      <div className="container-page flex flex-col gap-8 py-16">
        <Suspense fallback={<Skeleton className="h-44 rounded-xl" />}>
          <SearchResult searchParams={searchParams} />
        </Suspense>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">{t("browseByCategory")}</h2>
          <ul className="flex flex-wrap gap-2.5">
            {productCategoryNav.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="rounded-full border px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
