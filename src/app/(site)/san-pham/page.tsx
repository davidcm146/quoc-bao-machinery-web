import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { JsonLd } from "@/components/seo/json-ld"
import { CATEGORY_ICON_BY_SLUG, CategoryTile } from "@/components/shared/category-tile"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { PageHeader } from "@/components/shared/page-header"
import { ProductCard } from "@/components/shared/product-card"
import { productCategories, siteConfig } from "@/config/site"
import type { ProductSummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"

const PRODUCT_COUNT = 8

const mainCategories = productCategories.slice(0, 3)
const accessoryCategories = productCategories.slice(3)

const compareRows = [
  { criterion: "Độ khô bùn sau ép", khungBan: "[Cao nhất]", bangTai: "[Trung bình]", trucVit: "[Khá]" },
  { criterion: "Chế độ vận hành", khungBan: "Theo mẻ", bangTai: "Liên tục", trucVit: "Liên tục, tự động" },
  { criterion: "Diện tích lắp đặt", khungBan: "[Lớn]", bangTai: "[Trung bình]", trucVit: "[Nhỏ gọn]" },
  {
    criterion: "Phù hợp với",
    khungBan: "Bùn công nghiệp, hóa chất",
    bangTai: "Lưu lượng lớn, bùn sinh học",
    trucVit: "Trạm nhỏ, ít người vận hành",
  },
]

function categoryProducts(categorySlug: string): ProductSummary[] {
  return Array.from({ length: PRODUCT_COUNT }, (_, i) => i + 1)
    .slice(0, 4)
    .map((n) => ({
      slug: `model-${n}`,
      categorySlug,
      name: `${productCategories.find((c) => c.slug === categorySlug)?.name} [MODEL ${n}]`,
      price: null,
      keySpec: { label: "Diện tích lọc", value: "[xx]", unit: "m²" },
      keySpec2: { label: "Động cơ", value: "[xx]", unit: "kW" },
      rentable: n <= 2,
    }))
}

export const metadata = createMetadata({
  title: `Sản phẩm - Máy ép bùn, thiết bị và phụ tùng | ${siteConfig.name}`,
  description: "Toàn bộ danh mục máy ép bùn khung bản, băng tải, trục vít cùng thiết bị và phụ tùng đi kèm.",
  path: "/san-pham",
})

export default function ProductCategoriesPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Sản phẩm", path: "/san-pham" },
        ]}
        eyebrow="Sản phẩm"
        title="Sản phẩm"
        description={`Máy ép bùn khung bản, băng tải, trục vít và thiết bị phụ trợ do ${siteConfig.name} sản xuất, cung cấp và cho thuê.`}
      />

      <div className="container-page flex flex-col gap-16 py-16">
        <ul className="relative z-10 -mt-24 grid grid-cols-2 gap-3 rounded-2xl border bg-card p-4 shadow-[0_18px_44px_rgba(15,61,35,.14)] sm:grid-cols-4 lg:grid-cols-7">
          {productCategories.map((category) => (
            <li key={category.slug}>
              <CategoryTile
                category={category}
                count={PRODUCT_COUNT}
                className="border-0 p-2 shadow-none hover:-translate-y-0"
              />
            </li>
          ))}
        </ul>

        {mainCategories.map((category) => {
          const Icon = CATEGORY_ICON_BY_SLUG[category.slug]
          const path = routes.category(category.slug)
          return (
            <section
              key={category.slug}
              aria-labelledby={`group-${category.slug}`}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-5" strokeWidth={1.9} aria-hidden />
                  </span>
                  <div>
                    <h2 id={`group-${category.slug}`} className="text-xl font-bold md:text-2xl">
                      {category.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {category.description} ·{" "}
                      <strong className="text-brand-dark">{PRODUCT_COUNT} sản phẩm</strong>
                    </p>
                  </div>
                </div>
                <Link
                  href={path}
                  className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Xem tất cả
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
                {categoryProducts(category.slug).map((product) => (
                  <li key={product.slug}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <section aria-labelledby="accessories-title" className="flex flex-col gap-5">
          <h2 id="accessories-title" className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            Thiết bị phụ trợ &amp; phụ tùng
          </h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {accessoryCategories.map((category) => {
              const Icon = CATEGORY_ICON_BY_SLUG[category.slug]
              return (
                <li key={category.slug}>
                  <Link
                    href={routes.category(category.slug)}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md"
                  >
                    <ImagePlaceholder
                      label={`Ảnh ${category.name.toLowerCase()}`}
                      className="aspect-video rounded-none"
                    />
                    <div className="flex items-center gap-2.5 p-4">
                      <Icon className="size-4.5 shrink-0 text-primary" strokeWidth={1.9} aria-hidden />
                      <div className="flex-1">
                        <strong className="block text-sm group-hover:text-primary">{category.name}</strong>
                        <span className="text-xs text-muted-foreground">{PRODUCT_COUNT} sản phẩm</span>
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
                Hướng dẫn chọn máy
              </span>
              <h2 id="compare-title" className="text-2xl font-bold md:text-[2rem]">
                Nên chọn loại máy ép bùn nào?
              </h2>
              <p className="max-w-xl text-muted-foreground">
                So sánh nhanh 3 dòng máy. Kỹ sư sẽ tư vấn chính xác theo lưu lượng và loại bùn thực tế.
              </p>
            </div>
            <a
              href={siteConfig.contact.hotlineHref}
              className="flex h-12 shrink-0 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground"
            >
              Nhờ kỹ sư tư vấn
            </a>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="bg-brand-dark text-brand-dark-foreground">
                  <th className="px-4 py-3 text-left font-semibold">Tiêu chí</th>
                  <th className="px-4 py-3 text-left font-semibold">Khung bản</th>
                  <th className="px-4 py-3 text-left font-semibold">Băng tải</th>
                  <th className="px-4 py-3 text-left font-semibold">Trục vít</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.criterion} className="border-t">
                    <th
                      scope="row"
                      className="w-1/4 bg-surface px-4 py-3 text-left font-semibold text-brand-dark"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">{row.khungBan}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.bangTai}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.trucVit}</td>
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
