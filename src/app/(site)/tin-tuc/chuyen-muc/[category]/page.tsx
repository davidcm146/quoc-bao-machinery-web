import { notFound } from "next/navigation"
import { Suspense } from "react"
import Link from "next/link"

import { JsonLd } from "@/components/seo/json-ld"
import { ArticleCard } from "@/components/shared/article-card"
import { PageHeader } from "@/components/shared/page-header"
import { Pagination } from "@/components/shared/pagination"
import {
  ARTICLE_CATEGORY_LABEL,
  articleCategorySchema,
  type ArticleCategory,
} from "@/features/articles/schema"
import { mockArticles } from "@/features/articles/mock-data"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"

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

export async function generateMetadata({ params }: PageProps<"/tin-tuc/chuyen-muc/[category]">) {
  const { category } = await params
  if (!isArticleCategory(category)) return {}

  return createMetadata({
    title: `${ARTICLE_CATEGORY_LABEL[category]} - Tin tức`,
    path: routes.newsCategory(category),
  })
}

/** Reads `searchParams` (the `?nganh=` industry filter), so its own Suspense boundary (Cache Components). */
async function CategoryArticleList({
  category,
  searchParams,
}: {
  category: ArticleCategory
  searchParams: PageProps<"/tin-tuc/chuyen-muc/[category]">["searchParams"]
}) {
  const { nganh, page: pageParam } = await searchParams
  const industry = typeof nganh === "string" ? nganh : undefined

  const items = mockArticles.filter((a) => a.category === category && (!industry || a.industry === industry))

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, Number(pageParam) || 1), totalPages)
  const pageItems = items.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const path = routes.newsCategory(category)
  const basePath = industry ? `${path}?nganh=${encodeURIComponent(industry)}` : path

  return (
    <>
      <p className="border-b pb-3 text-sm text-muted-foreground">
        Tìm thấy <strong className="text-brand-dark">{items.length}</strong> tin
        {industry && (
          <>
            {" "}
            trong ngành <strong className="text-brand-dark">{industry.replace(/-/g, " ")}</strong> ·{" "}
            <Link href={path} className="text-primary hover:underline">
              Bỏ lọc
            </Link>
          </>
        )}
      </p>
      {pageItems.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-3">
          {pageItems.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Chưa có tin nào trong mục này.</p>
      )}

      <Pagination basePath={basePath} totalPages={totalPages} currentPage={currentPage} />
    </>
  )
}

export default async function NewsCategoryPage({
  params,
  searchParams,
}: PageProps<"/tin-tuc/chuyen-muc/[category]">) {
  const { category } = await params
  if (!isArticleCategory(category)) notFound()

  const path = routes.newsCategory(category)
  const items = mockArticles.filter((a) => a.category === category)

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Tin tức", path: routes.news() },
          { name: ARTICLE_CATEGORY_LABEL[category], path },
        ]}
        eyebrow="Tin tức"
        title={ARTICLE_CATEGORY_LABEL[category]}
      />

      <div className="container-page flex flex-col gap-6 py-16">
        <Link href={routes.news()} className="w-fit text-sm font-semibold text-primary hover:underline">
          ← Tất cả tin tức
        </Link>

        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-surface" />}>
          <CategoryArticleList category={category} searchParams={searchParams} />
        </Suspense>
      </div>

      <JsonLd data={itemListJsonLd(items.map((a) => ({ name: a.title, path: routes.article(a.slug) })))} />
    </>
  )
}
