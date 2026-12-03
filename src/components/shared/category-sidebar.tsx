import { Link } from "@/i18n/navigation"
import { ChevronRightIcon, MenuIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { getProductCategoryNav } from "@/config/site"
import { useTypedLocale } from "@/i18n/get-locale"
import { cn } from "@/lib/utils"

/** "Danh mục sản phẩm" panel + consult box (category, product and article pages). */
export function CategorySidebar({ activeHref }: { activeHref?: string }) {
  const t = useTranslations("CategorySidebar")
  const locale = useTypedLocale()
  const productCategoryNav = getProductCategoryNav(locale)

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
    </aside>
  )
}
