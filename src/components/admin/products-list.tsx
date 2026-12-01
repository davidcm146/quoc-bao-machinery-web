"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { PencilIcon, PlusIcon, StarIcon } from "lucide-react"

import { ProductStatusPill, RentalStatusPill } from "@/components/admin/pill"
import { StarToggle } from "@/components/admin/star-toggle"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { mockAdminProducts } from "@/features/admin/mock-data"
import { cn } from "@/lib/utils"

const MAX_FEATURED = 3

const CATEGORY_TABS = [
  { value: "all", label: "Tất cả", count: 32 },
  { value: "may-ep-bun-khung-ban", label: "Khung bản", count: 9 },
  { value: "may-ep-bun-bang-tai", label: "Băng tải", count: 7 },
  { value: "may-ep-bun-truc-vit", label: "Trục vít", count: 6 },
  { value: "phu-tro", label: "Phụ trợ", count: 10 },
  { value: "cho-thue", label: "Có cho thuê", count: 8 },
]

export function ProductsList() {
  const [category, setCategory] = useState("all")
  const [search, setSearch] = useState("")
  const [featuredById, setFeaturedById] = useState<Record<string, boolean>>({})

  const featuredCount = mockAdminProducts.filter((p) => featuredById[p.id] ?? p.featured).length

  const rows = useMemo(() => {
    return mockAdminProducts.filter((product) => {
      if (category === "cho-thue" && !product.rentalStatus) return false
      if (category !== "all" && category !== "cho-thue" && product.categorySlug !== category) return false
      if (search.trim()) {
        const q = search.trim().toLowerCase()
        if (!`${product.name} ${product.code}`.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [category, search])

  function toggleFeatured(id: string, next: boolean) {
    if (next && featuredCount >= MAX_FEATURED) {
      return
    }
    setFeaturedById((prev) => ({ ...prev, [id]: next }))
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Sản phẩm</h1>
          <p className="text-sm text-[#4B6354]">
            Bấm ★ để chọn sản phẩm nổi bật trên trang chủ (tối đa {MAX_FEATURED}).
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] bg-primary px-4 text-sm font-bold text-white"
        >
          <PlusIcon className="size-4" aria-hidden />
          Thêm sản phẩm
        </Link>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-gold bg-[#FEF9C3] p-3.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FDE68A] text-[#CA8A04]">
          <StarIcon className="size-4.5 fill-current" aria-hidden />
        </span>
        <p className="text-[13px] text-[#713F12]">
          <strong className="font-bold">
            {featuredCount}/{MAX_FEATURED} sản phẩm nổi bật
          </strong>{" "}
          đang hiện trên trang chủ. Bỏ chọn một sản phẩm trước khi chọn sản phẩm khác.
        </p>
      </div>

      <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1ECE4] p-3.5">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setCategory(tab.value)}
                className={cn(
                  "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                  category === tab.value
                    ? "bg-primary text-white"
                    : "border border-[#D3E6D9] bg-white text-brand-dark"
                )}
              >
                {tab.label} · {tab.count}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Tên, mã sản phẩm…"
            className="h-9.5 w-65 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                <th className="px-4 py-3">Sản phẩm</th>
                <th className="px-4 py-3 whitespace-nowrap">Danh mục</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">Nổi bật</th>
                <th className="px-4 py-3 whitespace-nowrap">Cho thuê</th>
                <th className="px-4 py-3 whitespace-nowrap">Tình trạng</th>
                <th className="px-4 py-3 whitespace-nowrap">Cập nhật</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((product) => {
                const featured = featuredById[product.id] ?? product.featured
                return (
                  <tr key={product.id} className="border-b border-[#EEF4F0] last:border-0 hover:bg-[#F4FAF6]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ImagePlaceholder label="Ảnh" className="size-13 shrink-0" />
                        <div className="flex flex-col gap-0.5">
                          <strong className="line-clamp-1 text-sm font-bold text-brand-dark">
                            {product.name}
                          </strong>
                          <span className="text-xs text-[#7A9384]">Mã: {product.code}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#3D5446]">{product.categoryName}</td>
                    <td className="px-4 py-3 text-center">
                      <StarToggle
                        active={featured}
                        title="Nổi bật trên trang chủ"
                        onChange={(v) => toggleFeatured(product.id, v)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <RentalStatusPill status={product.rentalStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <ProductStatusPill status={product.status} />
                    </td>
                    <td className="px-4 py-3 text-[13px] text-[#4B6354]">{product.updatedAtLabel}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/products/${product.id}`}
                        aria-label={`Sửa ${product.name}`}
                        className="inline-flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]"
                      >
                        <PencilIcon className="size-4 text-primary" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
