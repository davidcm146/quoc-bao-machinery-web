import { Link } from "@/i18n/navigation"
import {
  ContainerIcon,
  FilterIcon,
  FlaskConicalIcon,
  type LucideIcon,
  MoveHorizontalIcon,
  RectangleHorizontalIcon,
  RowsIcon,
  SettingsIcon,
  SquareAsteriskIcon,
  TableIcon,
  WavesIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"

import type { CategorySummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** Keyed by category `code` (stable across locales), not `slug` (differs per locale). */
export const CATEGORY_ICON_BY_CODE: Record<string, LucideIcon> = {
  MULTI_DISC_SCREW_PRESS: SquareAsteriskIcon,
  BELT_FILTER_PRESS: MoveHorizontalIcon,
  SUPER_SHALLOW_DAF: WavesIcon,
  DEEP_PRESSURE_DAF: ContainerIcon,
  FINE_SCREEN: TableIcon,
  ANTI_ROTATION_SCREEN: FlaskConicalIcon,
  MANURE_SEPARATOR: FilterIcon,
  RECTANGULAR_DAF: RectangleHorizontalIcon,
  MECHANICAL_BAR_SCREEN: RowsIcon,
}

/** design-spec "Sản phẩm" §2 "Danh mục sản phẩm": icon circle, name + product count pill,
 * gold underline bar on hover. */
export function CategoryTile({
  category,
  count,
  className,
}: {
  category: CategorySummary
  count?: number
  className?: string
}) {
  const Icon = CATEGORY_ICON_BY_CODE[category.code] ?? SettingsIcon
  const t = useTranslations("Common")

  return (
    <Link
      href={routes.category(category.slug)}
      className={cn(
        "group relative flex h-full flex-col items-center gap-2.5 px-2.5 py-6.5 text-center transition-colors hover:bg-[#F6F8FA]",
        className
      )}
    >
      <span className="flex size-17 shrink-0 items-center justify-center rounded-full bg-[#EEF1F4] text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-primary group-hover:text-gold group-hover:shadow-[0_12px_24px_rgba(0,50,97,.25)]">
        <Icon className="size-7.5" strokeWidth={1.9} aria-hidden />
      </span>
      {/* Fixed to 2 lines' worth of height so 1-line and 2-line names don't make tiles uneven */}
      <span className="flex min-h-10 items-center text-base font-bold text-primary line-clamp-2">
        {category.name}
      </span>
      {count !== undefined && (
        <span className="rounded-full bg-[#F4F5F7] px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          {t("productCount", { count })}
        </span>
      )}
      <span
        aria-hidden
        className="absolute inset-x-[24%] bottom-0 h-0.75 origin-center scale-x-0 rounded-sm bg-gold transition-transform duration-300 group-hover:scale-x-100"
      />
    </Link>
  )
}
