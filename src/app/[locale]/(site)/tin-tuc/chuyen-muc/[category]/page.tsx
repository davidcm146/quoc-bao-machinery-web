import { notFound } from "next/navigation"
import { Suspense } from "react"
import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

import { JsonLd } from "@/components/seo/json-ld"
import { ArticleCard } from "@/components/shared/article-card"
import { PageHeader } from "@/components/shared/page-header"
import { Pagination } from "@/components/shared/pagination"
import { getArticleCategoryByCode } from "@/features/articles/categories"
import { getArticleCount, getArticleSummaries } from "@/features/articles/queries"
import { articleCategorySchema, type ArticleCategory } from "@/features/articles/schema"
import { getTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"
import type { Locale } from "@/types/i18n"
import { CardGridSkeleton } from "@/components/shared/loading-skeletons"

function isArticleCategory(value: string): value is ArticleCategory {
  return articleCategorySchema.safeParse(value).success
}

/** Articles shown per page (design-spec "NewsCategoryPage" grid). */
const PAGE_SIZE = 6

/** Every category is pre-rendered via `generateStaticParams`; block instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export function generateStaticParams() {
  return articleCategorySchema.options.map((category) => ({ category }))
}

export async function generateMetadata({ params }: PageProps<"/[locale]/tin-tuc/chuyen-muc/[category]">) {
  const { category } = await params
  if (!isArticleCategory(category)) return {}

  const locale = await getTypedLocale()
  const t = await getTranslations("NewsCategoryPage")
  const categoryLabel = getArticleCategoryByCode(category)?.name[locale] ?? category
  return createMetadata({
    locale,
    title: t("metaTitle", { category: categoryLabel }),
    path: routes.newsCategory(category),
  })
}

/** Reads `searchParams` (the page number), so its own Suspense boundary (Cache Components). */
async function CategoryArticleList({
  category,
  locale,
  searchParams,
}: {
  category: ArticleCategory
  locale: Locale
  searchParams: PageProps<"/[locale]/tin-tuc/chuyen-muc/[category]">["searchParams"]
}) {
  const { page: pageParam } = await searchParams
  const t = await getTranslations("NewsCategoryPage")

  const totalCount = await getArticleCount({ locale, category })
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, Number(pageParam) || 1), totalPages)
  const pageItems = await getArticleSummaries({ locale, category, page: currentPage, pageSize: PAGE_SIZE })

  const path = routes.newsCategory(category)

  return (
    <>
      <p className="border-b pb-3 text-sm text-muted-foreground">{t("foundCount", { count: totalCount })}</p>
      {pageItems.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-3">
          {pageItems.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">{t("empty")}</p>
      )}

      <Pagination basePath={path} totalPages={totalPages} currentPage={currentPage} />
    </>
  )
}

export default async function NewsCategoryPage({
  params,
  searchParams,
}: PageProps<"/[locale]/tin-tuc/chuyen-muc/[category]">) {
  const { category } = await params
  if (!isArticleCategory(category)) notFound()

  const t = await getTranslations("NewsCategoryPage")
  const tNav = await getTranslations("Nav")
  const locale = await getTypedLocale()
  const categoryLabel = getArticleCategoryByCode(category)?.name[locale] ?? category

  const path = routes.newsCategory(category)
  const items = await getArticleSummaries({ locale, category, limit: 20 })

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("news"), path: routes.news() },
          { name: categoryLabel, path },
        ]}
        title={categoryLabel}
        image={{ src: "/brand/site/project-daf-thuysan-cuulong.jpg" }}
      />

      <div className="container-page flex flex-col gap-6 py-16">
        <Link href={routes.news()} className="w-fit text-sm font-semibold text-primary hover:underline">
          {t("backToAll")}
        </Link>

        <Suspense fallback={<CardGridSkeleton count={4} />}>
          <CategoryArticleList category={category} locale={locale} searchParams={searchParams} />
        </Suspense>
      </div>

      <JsonLd data={itemListJsonLd(items.map((a) => ({ name: a.title, path: routes.article(a.slug) })))} />
    </>
  )
}
