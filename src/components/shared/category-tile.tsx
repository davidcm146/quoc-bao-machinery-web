import Link from "next/link"
import {
  ContainerIcon,
  FlaskConicalIcon,
  type LucideIcon,
  MoveHorizontalIcon,
  SettingsIcon,
  SquareAsteriskIcon,
  TableIcon,
  WavesIcon,
} from "lucide-react"

import type { CategorySummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

export const CATEGORY_ICON_BY_SLUG: Record<string, LucideIcon> = {
  "may-ep-bun-khung-ban": TableIcon,
  "may-ep-bun-bang-tai": MoveHorizontalIcon,
  "may-ep-bun-truc-vit": SquareAsteriskIcon,
  "bon-pha-hoa-chat": FlaskConicalIcon,
  "bom-bun": WavesIcon,
  "vai-loc-tam-loc": ContainerIcon,
  "phu-tung-thay-the": SettingsIcon,
}

/** design-spec §4 "CategoryTile": icon in a tint square, name + product count. */
export function CategoryTile({
  category,
  count,
  className,
}: {
  category: CategorySummary
  count?: number
  className?: string
}) {
  const Icon = CATEGORY_ICON_BY_SLUG[category.slug] ?? SettingsIcon

  return (
    <Link
      href={routes.category(category.slug)}
      className={cn(
        "group flex h-full flex-col items-center gap-2.5 rounded-xl border bg-card p-4 text-center transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md",
        className
      )}
    >
      <span className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" strokeWidth={1.9} aria-hidden />
      </span>
      {/* Fixed to 2 lines' worth of height so 1-line and 2-line names don't make tiles uneven */}
      <span className="flex min-h-10 items-center text-sm font-bold line-clamp-2">{category.name}</span>
      {count !== undefined && <span className="text-xs text-muted-foreground">{count} sản phẩm</span>}
    </Link>
  )
}
