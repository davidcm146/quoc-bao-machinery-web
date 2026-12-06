import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { RentalMachine, RentalStatus } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

const STATUS_BADGE_CLASS: Record<Exclude<RentalStatus, "MAINTENANCE">, string> = {
  AVAILABLE: "bg-primary text-primary-foreground",
  RENTED: "bg-rented text-rented-foreground",
}

export function RentalCard({ machine }: { machine: RentalMachine }) {
  const t = useTranslations("RentalCard")
  const { name, image, rentalStatus } = machine
  const href = routes.product(machine.categorySlug, machine.slug)
  const available = rentalStatus === "AVAILABLE"

  return (
    <article className="group relative flex h-full gap-3 rounded-[12px] border border-input bg-card p-3 transition-shadow hover:shadow-md sm:flex-col sm:gap-2">
      <div className="relative w-28 shrink-0 sm:w-full">
        <ImagePlaceholder
          label={image?.alt ?? t("imageLabel")}
          src={image?.url}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="aspect-[4/3] w-full rounded-lg"
        />
        <span
          className={cn(
            "absolute top-2 left-2 rounded-md px-2 py-1 text-xs font-bold",
            STATUS_BADGE_CLASS[rentalStatus]
          )}
        >
          {t(`status.${rentalStatus}`)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:contents">
        <h3 className="line-clamp-2 text-sm font-bold md:text-base">
          <Link href={href} className="group-hover:text-primary after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="font-bold text-primary">{t("priceOnRequest")}</p>
        <Button
          asChild
          variant={available ? "default" : "secondary"}
          className="relative z-10 mt-auto w-full font-semibold"
        >
          <Link href={`${routes.rental()}#yeu-cau-thue`}>{available ? t("ctaRequest") : t("ctaWaitlist")}</Link>
        </Button>
      </div>
    </article>
  )
}
