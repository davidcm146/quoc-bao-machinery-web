import type { Metadata } from "next"

import { PostsList } from "@/components/admin/posts-list"
import { siteConfig } from "@/config/site"
import { articleCategoryDefinitions, getArticleCategoryByCode } from "@/features/articles/categories"
import { getArticleCategoryCounts, listArticles } from "@/features/articles/queries"
import type { ArticleCategory } from "@/features/articles/schema"

export const metadata: Metadata = {
  title: `Tin tức – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

const PAGE_SIZE = 20

/** Filtered by searchParams, reads live data; no static shell, so it blocks
 * instead of streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export default async function AdminPostsPage({ searchParams }: PageProps<"/admin/posts">) {
  const sp = await searchParams
  const categoryParam = typeof sp.category === "string" ? sp.category : undefined
  const category =
    categoryParam && getArticleCategoryByCode(categoryParam) ? (categoryParam as ArticleCategory) : undefined
  const search = typeof sp.search === "string" && sp.search.trim() ? sp.search : undefined
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1

  const [list, counts] = await Promise.all([
    listArticles({ category, search, page, pageSize: PAGE_SIZE }),
    getArticleCategoryCounts(),
  ])

  return (
    <PostsList
      items={list.items}
      total={list.total}
      page={list.page}
      pageSize={list.pageSize}
      categories={articleCategoryDefinitions.map((c) => ({ code: c.code, name: c.name.vi }))}
      categoryCounts={counts}
      currentCategory={category}
      currentSearch={search ?? ""}
    />
  )
}
