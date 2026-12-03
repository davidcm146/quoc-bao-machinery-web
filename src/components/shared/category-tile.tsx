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

/** design-spec §4 "CategoryTile": icon in a tint square, name + product count. */
export function CategoryTile({
  category,
  count,
  className,
  highlightFeatured = true,
}: {
  category: CategorySummary
  count?: number
  className?: string
  /** Set false where every tile should look the same (e.g. the flat row on /san-pham). */
  highlightFeatured?: boolean
}) {
  const Icon = CATEGORY_ICON_BY_CODE[category.code] ?? SettingsIcon
  const t = useTranslations("Common")
  const featured = highlightFeatured && category.featured

  return (
    <Link
      href={routes.category(category.slug)}
      className={cn(
        "group flex h-full flex-col items-center gap-2.5 rounded-xl border bg-card p-4 text-center transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md",
        // `ring`/`bg` instead of `border`/`shadow`: some callers reset those with
        // their own `className` (e.g. the flat tiles on /san-pham), which would
        // otherwise cancel this highlight out.
        featured && "bg-accent/60 ring-2 ring-primary/60",
        className
      )}
    >
      <span
        className={cn(
          "flex size-13 shrink-0 items-center justify-center rounded-xl text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
          featured ? "bg-primary/15" : "bg-accent"
        )}
      >
        <Icon className="size-6" strokeWidth={1.9} aria-hidden />
      </span>
      {/* Fixed to 2 lines' worth of height so 1-line and 2-line names don't make tiles uneven */}
      <span className="flex min-h-10 items-center text-sm font-bold line-clamp-2">{category.name}</span>
      {count !== undefined && (
        <span className="text-xs text-muted-foreground">{t("productCount", { count })}</span>
      )}
    </Link>
  )
}
