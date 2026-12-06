"use client"

import { usePathname } from "@/i18n/navigation"
import { MessageCircleIcon, PencilIcon, PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { siteConfig } from "@/config/site"
import { routes } from "@/lib/routes"

/**
 * Sticky mobile call-to-action bar (design-spec §2 "MobileBottomBar"). Hidden
 * from `md` up, where FloatingContact + inline CTAs take over. The third
 * button is "Thuê máy" on the rental page, "Báo giá" everywhere else.
 */
export function MobileBottomBar() {
  const t = useTranslations("MobileBottomBar")
  const tCommon = useTranslations("Common")
  const pathname = usePathname()
  const onRentalPage = pathname === routes.rental()

  const thirdAction = onRentalPage
    ? { href: "#yeu-cau-thue", label: t("rentThisMachine") }
    : { href: "#bao-gia", label: tCommon("getQuote") }

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t bg-background p-2.5 shadow-[0_-4px_14px_rgba(0,50,97,.08)] md:hidden"
    >
      <a
        href={siteConfig.contact.hotlineHref}
        target="_blank"
        rel="noopener noreferrer"
        data-event="click_call"
        data-event-location="bottom_bar"
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-lg bg-accent text-xs font-bold text-brand-dark"
      >
        <PhoneIcon className="size-5" aria-hidden />
        {t("callNow")}
      </a>
      <a
        href={siteConfig.contact.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        data-event="click_zalo"
        data-event-location="bottom_bar"
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-lg bg-zalo text-xs font-bold text-zalo-foreground"
      >
        <MessageCircleIcon className="size-5" aria-hidden />
        Zalo
      </a>
      <a
        href={thirdAction.href}
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-lg bg-primary text-xs font-bold text-primary-foreground"
      >
        <PencilIcon className="size-[18px]" aria-hidden />
        {thirdAction.label}
      </a>
    </nav>
  )
}
