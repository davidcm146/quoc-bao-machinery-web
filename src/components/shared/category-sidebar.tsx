import { Link } from "@/i18n/navigation"
import { ChevronRightIcon, MenuIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { getProductCategoryNav } from "@/config/site"
import { useTypedLocale } from "@/i18n/get-locale"
import { cn } from "@/lib/utils"

const AREA_OPTION_COUNT = 3
const OPERATION_OPTION_COUNT = 2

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
  const t = useTranslations("CategorySidebar")
  const locale = useTypedLocale()
  const productCategoryNav = getProductCategoryNav(locale)
  const areaOptions = Array.from({ length: AREA_OPTION_COUNT }, (_, i) => t(`areaOptions.${i}`))
  const operationOptions = Array.from({ length: OPERATION_OPTION_COUNT }, (_, i) => t(`operationOptions.${i}`))

  return (
    <aside className="hidden flex-col gap-4 lg:flex">
      <nav aria-label={t("categoriesLabel")} className="overflow-hidden rounded-lg border bg-card">
        <p className="flex items-center gap-2 bg-brand-dark px-4 py-3 text-sm font-bold text-brand-dark-foreground">
          <MenuIcon className="size-4" aria-hidden />
          {t("categoriesLabel")}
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
          <p className="bg-brand-dark px-4 py-3 text-sm font-bold text-brand-dark-foreground">{t("filterTitle")}</p>
          <div className="flex flex-col gap-5 p-4">
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 font-bold text-brand-dark">{t("areaLegend")}</legend>
              {areaOptions.map((option, index) => (
                <label key={index} className="flex items-center gap-2.5 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" />
                  {option}
                </label>
              ))}
            </fieldset>
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 font-bold text-brand-dark">{t("operationLegend")}</legend>
              {operationOptions.map((option, index) => (
                <label key={index} className="flex items-center gap-2.5 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" />
                  {option}
                </label>
              ))}
            </fieldset>
            <Button type="button" className="h-10">
              {t("filterSubmit")}
            </Button>
          </div>
        </div>
      )}
    </aside>
  )
}
