import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CategoryTile } from "@/components/shared/category-tile"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { productCategories } from "@/config/site"
import type { ProductSummary } from "@/features/products/schema"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

/** TODO: replace with `HomePage.featuredProducts` (exactly 3, Payload relationship). */
const featured: (ProductSummary & { specs: { label: string; value: string }[] })[] = [
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-khung-ban",
    name: "Máy ép bùn khung bản [MODEL]",
    price: null,
    keySpec: null,
    rentable: true,
    specs: [
      { label: "Lọc", value: "[xx] m²" },
      { label: "Số tấm lọc", value: "[xx]" },
      { label: "Động cơ", value: "[xx] kW" },
    ],
  },
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-bang-tai",
    name: "Máy ép bùn băng tải [MODEL]",
    price: null,
    keySpec: null,
    rentable: true,
    specs: [
      { label: "Khổ băng", value: "[xx] mm" },
      { label: "Lưu lượng", value: "[xx] m³/h" },
      { label: "Động cơ", value: "[xx] kW" },
    ],
  },
  {
    slug: "model-1",
    categorySlug: "may-ep-bun-truc-vit",
    name: "Máy ép bùn trục vít [MODEL]",
    price: null,
    keySpec: null,
    rentable: false,
    specs: [
      { label: "Công suất", value: "[xx] kg DS/h" },
      { label: "Lưu lượng", value: "[xx] m³/h" },
      { label: "Động cơ", value: "[xx] kW" },
    ],
  },
]

function categoryTypeLabel(categorySlug: string) {
  const category = productCategories.find((c) => c.slug === categorySlug)
  return category?.name.replace("Máy ép bùn ", "").toUpperCase() ?? ""
}

export function FeaturedProducts() {
  return (
    <section aria-labelledby="featured-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-10">
        <div data-reveal className="flex flex-col gap-2 border-b-2 border-primary pb-2.5">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            Sản phẩm
          </span>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-title" className="text-2xl font-bold md:text-[2rem]">
              Sản phẩm nổi bật
            </h2>
            <Link
              href="/san-pham"
              className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Xem tất cả sản phẩm
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-7">
          {productCategories.map((category, index) => (
            <li
              key={category.slug}
              data-reveal
              style={revealDelay(index, 60)}
              className="w-28 shrink-0 sm:w-auto"
            >
              <CategoryTile category={category} count={8} />
            </li>
          ))}
        </ul>

        <ul className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {featured.map((product, index) => {
            const href = routes.product(product.categorySlug, product.slug)
            return (
              <li
                key={`${product.categorySlug}-${product.slug}`}
                data-reveal
                style={revealDelay(index, 120)}
                className="w-72 shrink-0 sm:w-auto"
              >
                <article className="group relative flex h-full flex-col gap-4 rounded-2xl border bg-card p-4 shadow-[0_18px_44px_rgba(15,61,35,.08)] transition-shadow hover:shadow-[0_18px_44px_rgba(15,61,35,.14)]">
                  <div className="relative overflow-hidden rounded-xl">
                    {product.rentable && (
                      <Badge className="absolute top-3 left-3 z-10 bg-gold text-gold-foreground">
                        Có cho thuê
                      </Badge>
                    )}
                    <ImagePlaceholder
                      label="Ảnh sản phẩm"
                      className="aspect-[5/4] w-full rounded-none transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-extrabold tracking-wide text-primary uppercase">
                      {categoryTypeLabel(product.categorySlug)}
                    </span>
                    <h3 className="text-xl font-bold">
                      <Link href={href} className="after:absolute after:inset-0">
                        {product.name}
                      </Link>
                    </h3>
                  </div>
                  <dl className="grid grid-cols-3 gap-2 rounded-lg bg-surface p-3 text-center">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex flex-col gap-0.5">
                        <dt className="text-[11px] text-muted-foreground">{spec.label}</dt>
                        <dd className="text-sm font-bold text-brand-dark">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <div className="flex flex-col leading-tight">
                      <span className="text-xs text-muted-foreground">Giá</span>
                      <span className="font-bold text-primary">Liên hệ</span>
                    </div>
                    <Button asChild className="relative z-10 rounded-full font-semibold">
                      <Link href={`${href}#bao-gia`}>
                        Báo giá
                        <ArrowRightIcon data-icon="inline-end" />
                      </Link>
                    </Button>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
