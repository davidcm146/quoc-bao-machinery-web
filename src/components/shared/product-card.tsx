import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { ProductSummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"

export function ProductCard({ product }: { product: ProductSummary }) {
  const { name } = product
  const href = routes.product(product.categorySlug, product.slug)

  return (
    <article className="group relative flex h-full flex-col gap-2 rounded-lg border bg-card p-3 transition-shadow hover:shadow-md">
      <ImagePlaceholder label="Ảnh sản phẩm" className="aspect-[4/3] w-full" />
      <h3 className="line-clamp-2 text-sm font-bold md:text-base">
        {/* Stretched link: whole card is clickable, one link per product for crawlers */}
        <Link href={href} className="group-hover:text-primary after:absolute after:inset-0">
          {name}
        </Link>
      </h3>
      <Button asChild variant="secondary" className="relative z-10 mt-auto w-full font-semibold">
        <Link href={`${href}#bao-gia`}>Nhận báo giá</Link>
      </Button>
    </article>
  )
}
