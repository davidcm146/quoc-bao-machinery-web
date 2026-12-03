"use client"

import { useTranslations } from "next-intl"

import { Link, usePathname } from "@/i18n/navigation"
import { mainNav } from "@/config/site"
import { cn } from "@/lib/utils"

export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}

/** Inline header menu — flat links, no dropdown (categories live on the /san-pham page instead). */
export function MainNav() {
  const pathname = usePathname()
  const t = useTranslations("Nav")

  return (
    <nav
      aria-label={t("mainMenuLabel")}
      className="hidden min-w-0 flex-1 flex-wrap gap-x-1 text-[15px] font-semibold lg:flex"
    >
      {mainNav.map((item) => {
        const active = isActivePath(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "px-3 py-6.25 whitespace-nowrap text-brand-dark hover:text-primary",
              active && "text-primary shadow-[inset_0_-3px_0_var(--primary)]"
            )}
          >
            {t(item.title)}
          </Link>
        )
      })}
    </nav>
  )
}
