import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { ProductSummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"

export function ProductCard({ product }: { product: ProductSummary }) {
  const t = useTranslations("Common")
  const { name, image } = product
  const href = routes.product(product.categorySlug, product.slug)

  return (
    <article className="group relative flex h-full flex-col gap-2 rounded-lg border bg-card p-3 transition-shadow hover:shadow-md">
      <ImagePlaceholder
        label={image?.alt ?? t("productImageLabel")}
        src={image?.url}
        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="aspect-[4/3] w-full"
      />
      <h3 className="line-clamp-2 text-sm font-bold md:text-base">
        {/* Stretched link: whole card is clickable, one link per product for crawlers */}
        <Link href={href} className="group-hover:text-primary after:absolute after:inset-0">
          {name}
        </Link>
      </h3>
      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <span className="text-sm font-bold text-primary">{t("priceOnRequest")}</span>
        <Button asChild size="sm" variant="secondary" className="relative z-10 font-semibold">
          <Link href={`${href}#bao-gia`}>{t("getQuote")}</Link>
        </Button>
      </div>
    </article>
  )
}
