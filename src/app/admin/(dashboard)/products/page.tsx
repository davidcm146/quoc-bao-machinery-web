import type { Metadata } from "next"

import { ProductsList } from "@/components/admin/products-list"
import { siteConfig } from "@/config/site"
import { getProductCategoryByCode, getProductCategories } from "@/features/products/categories"
import { getProductCategoryCounts, listProducts } from "@/features/products/queries"
import type { ProductCategoryCode } from "@/features/products/categories"

export const metadata: Metadata = {
  title: `Sản phẩm – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

const PAGE_SIZE = 20

/** Filtered by searchParams, reads live data; no static shell, so it blocks
 * instead of streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export default async function AdminProductsPage({ searchParams }: PageProps<"/admin/products">) {
  const sp = await searchParams
  const categoryParam = typeof sp.category === "string" ? sp.category : undefined
  const category =
    categoryParam && getProductCategoryByCode(categoryParam) ? (categoryParam as ProductCategoryCode) : undefined
  const search = typeof sp.search === "string" && sp.search.trim() ? sp.search : undefined
  const rentable = sp.rentable === "1" ? true : undefined
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1

  const [list, counts] = await Promise.all([
    listProducts({ category, search, rentable, page, pageSize: PAGE_SIZE }),
    getProductCategoryCounts(),
  ])

  return (
    <ProductsList
      items={list.items}
      total={list.total}
      page={list.page}
      pageSize={list.pageSize}
      categories={getProductCategories("vi")}
      categoryCounts={counts}
      currentCategory={category}
      currentRentable={Boolean(rentable)}
      currentSearch={search ?? ""}
    />
  )
}
