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
      className="hidden min-w-0 flex-1 flex-wrap justify-end gap-x-[30px] lg:flex"
    >
      {mainNav.map((item) => {
        const active = isActivePath(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative px-0.5 py-7 text-[14px] font-bold tracking-[0.05em] whitespace-nowrap text-primary uppercase",
              "after:absolute after:inset-x-0 after:bottom-5 after:h-0.5 after:scale-x-0 after:bg-primary after:transition-transform after:duration-200",
              "hover:after:scale-x-100",
              active && "after:scale-x-100"
            )}
          >
            {t(item.title)}
          </Link>
        )
      })}
    </nav>
  )
}
