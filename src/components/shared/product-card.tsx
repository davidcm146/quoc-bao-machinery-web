import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { ProductSummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"

export function ProductCard({ product }: { product: ProductSummary }) {
  const t = useTranslations("Common")
  const { name, image, rentable } = product
  const href = routes.product(product.categorySlug, product.slug)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-input bg-card transition-shadow hover:shadow-md">
      <div className="relative">
        <ImagePlaceholder
          label={image?.alt ?? t("productImageLabel")}
          src={image?.url}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="aspect-[4/3] w-full rounded-none"
        />
        {rentable && (
          <span className="absolute top-2.5 left-2.5 rounded-[5px] bg-gold px-1.75 py-1 text-[10px] font-extrabold tracking-[0.04em] text-gold-foreground">
            {t("rentableBadge")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <h3 className="line-clamp-2 text-sm font-bold md:text-base">
          {/* Stretched link: whole card is clickable, one link per product for crawlers */}
          <Link href={href} className="group-hover:text-primary after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 border-t pt-3.5">
          <span className="text-sm font-bold text-primary">{t("priceOnRequest")}</span>
          <Button asChild className="relative z-10 h-10 rounded-[10px] px-3.5 text-[13px] font-bold">
            <Link href={`${href}#bao-gia`}>{t("getQuote")}</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
