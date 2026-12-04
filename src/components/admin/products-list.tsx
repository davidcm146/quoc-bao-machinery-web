import Link from "next/link"
import { PencilIcon, PlusIcon } from "lucide-react"

import { RentalStatusPill } from "@/components/admin/pill"
import { ProductPublishToggle } from "@/components/admin/product-publish-toggle"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { ProductCategoryCode } from "@/features/products/categories"
import type { CategorySummary, ProductListItem } from "@/features/products/schema"
import { cn } from "@/lib/utils"

type Props = {
  items: ProductListItem[]
  total: number
  page: number
  pageSize: number
  categories: CategorySummary[]
  categoryCounts: Record<string, number>
  currentCategory?: ProductCategoryCode
  currentRentable: boolean
  currentSearch: string
}

/** Builds `/admin/products?...` preserving the given overrides, dropping `page`. */
function tabHref(params: { category?: string; rentable?: boolean }) {
  const qs = new URLSearchParams()
  if (params.category) qs.set("category", params.category)
  if (params.rentable) qs.set("rentable", "1")
  const query = qs.toString()
  return query ? `/admin/products?${query}` : "/admin/products"
}

export function ProductsList({
  items,
  total,
  page,
  pageSize,
  categories,
  categoryCounts,
  currentCategory,
  currentRentable,
  currentSearch,
}: Props) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const allCount = Object.values(categoryCounts).reduce((sum, n) => sum + n, 0)

  function pageHref(targetPage: number) {
    const qs = new URLSearchParams()
    if (currentCategory) qs.set("category", currentCategory)
    if (currentRentable) qs.set("rentable", "1")
    if (currentSearch) qs.set("search", currentSearch)
    if (targetPage > 1) qs.set("page", String(targetPage))
    const query = qs.toString()
    return query ? `/admin/products?${query}` : "/admin/products"
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Sản phẩm</h1>
          <p className="text-sm text-[#4B6354]">{total} sản phẩm.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] bg-primary px-4 text-sm font-bold text-white"
        >
          <PlusIcon className="size-4" aria-hidden />
          Thêm sản phẩm
        </Link>
      </div>

      <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1ECE4] p-3.5">
          <div className="flex flex-wrap gap-2">
            <Link
              href={tabHref({})}
              className={cn(
                "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                !currentCategory && !currentRentable
                  ? "bg-primary text-white"
                  : "border border-[#D3E6D9] bg-white text-brand-dark"
              )}
            >
              Tất cả · {allCount}
            </Link>
            {categories.map((category) => (
              <Link
                key={category.code}
                href={tabHref({ category: category.code })}
                className={cn(
                  "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                  currentCategory === category.code
                    ? "bg-primary text-white"
                    : "border border-[#D3E6D9] bg-white text-brand-dark"
                )}
              >
                {category.name} · {categoryCounts[category.code] ?? 0}
              </Link>
            ))}
            <Link
              href={tabHref({ rentable: true })}
              className={cn(
                "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                currentRentable
                  ? "bg-primary text-white"
                  : "border border-[#D3E6D9] bg-white text-brand-dark"
              )}
            >
              Có cho thuê
            </Link>
          </div>
          <form action="/admin/products" method="GET" className="flex items-center gap-2">
            {currentCategory && <input type="hidden" name="category" value={currentCategory} />}
            {currentRentable && <input type="hidden" name="rentable" value="1" />}
            <input
              type="search"
              name="search"
              defaultValue={currentSearch}
              placeholder="Tên sản phẩm…"
              className="h-9.5 w-65 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
            />
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                <th className="px-4 py-3">Sản phẩm</th>
                <th className="px-4 py-3 whitespace-nowrap">Danh mục</th>
                <th className="px-4 py-3 whitespace-nowrap">Tiếng Anh</th>
                <th className="px-4 py-3 whitespace-nowrap">Cho thuê</th>
                <th className="px-4 py-3 whitespace-nowrap">Cập nhật</th>
                <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((product) => (
                <tr key={product.id} className="border-b border-[#EEF4F0] last:border-0 hover:bg-[#F4FAF6]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ImagePlaceholder label="Ảnh" src={product.image?.url} sizes="52px" className="size-13 shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <strong className="line-clamp-1 text-sm font-bold text-brand-dark">
                          {product.nameVi}
                        </strong>
                        <span className="text-xs text-[#7A9384]">/{product.slugVi}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#3D5446]">{product.categoryName}</td>
                  <td className="px-4 py-3 text-sm text-[#3D5446]">
                    {product.hasEnglishPage ? "Có" : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <RentalStatusPill status={product.rentable ? product.rentalStatus : null} />
                  </td>
                  <td className="px-4 py-3 text-[13px] text-[#4B6354]">
                    {product.updatedAt.toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-4 py-3">
                    <ProductPublishToggle id={product.id} published={product.published} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/products/${product.id}`}
                      aria-label={`Sửa ${product.nameVi}`}
                      className="inline-flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]"
                    >
                      <PencilIcon className="size-4 text-primary" aria-hidden />
                    </Link>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-[#7A9384]">
                    Không có sản phẩm nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 border-t border-[#E1ECE4] p-3.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === page ? "page" : undefined}
                className={cn(
                  "flex size-8.5 items-center justify-center rounded-lg border text-sm font-semibold",
                  p === page ? "border-primary bg-primary text-white" : "border-[#D3E6D9] text-brand-dark"
                )}
              >
                {p}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
