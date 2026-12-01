import Link from "next/link"
import { ChevronRightIcon, MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { productCategoryNav } from "@/config/site"
import { cn } from "@/lib/utils"

const AREA_OPTIONS = ["Dưới 20 m²", "20 - 60 m²", "Trên 60 m²"]
const OPERATION_OPTIONS = ["Thủy lực tay", "Tự động"]

/**
 * "Danh mục sản phẩm" panel + consult box (category, product and article
 * pages). `showFilter` adds the "Bộ lọc" box (design-spec "FilterBox",
 * category page only) — static UI, not wired to real filtering yet.
 */
export function CategorySidebar({
  activeHref,
  showFilter = false,
}: {
  activeHref?: string
  showFilter?: boolean
}) {
  return (
    <aside className="hidden flex-col gap-4 lg:flex">
      <nav aria-label="Danh mục sản phẩm" className="overflow-hidden rounded-lg border bg-card">
        <p className="flex items-center gap-2 bg-brand-dark px-4 py-3 text-sm font-bold text-brand-dark-foreground">
          <MenuIcon className="size-4" aria-hidden />
          Danh mục sản phẩm
        </p>
        <ul className="divide-y">
          {productCategoryNav.map((category) => {
            const active = category.href === activeHref
            return (
              <li key={category.href}>
                <Link
                  href={category.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 text-sm hover:bg-accent hover:text-primary",
                    active && "bg-accent font-semibold text-primary"
                  )}
                >
                  {category.title}
                  <ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {showFilter && (
        <div className="overflow-hidden rounded-lg border bg-card">
          <p className="bg-brand-dark px-4 py-3 text-sm font-bold text-brand-dark-foreground">Bộ lọc</p>
          <div className="flex flex-col gap-5 p-4">
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 font-bold text-brand-dark">Diện tích lọc</legend>
              {AREA_OPTIONS.map((option) => (
                <label key={option} className="flex items-center gap-2.5 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" />
                  {option}
                </label>
              ))}
            </fieldset>
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 font-bold text-brand-dark">Vận hành</legend>
              {OPERATION_OPTIONS.map((option) => (
                <label key={option} className="flex items-center gap-2.5 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" />
                  {option}
                </label>
              ))}
            </fieldset>
            <Button type="button" className="h-10">
              Lọc sản phẩm
            </Button>
          </div>
        </div>
      )}
    </aside>
  )
}
