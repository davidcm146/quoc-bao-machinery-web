"use client"

import { usePathname } from "next/navigation"
import { MessageCircleIcon, PencilIcon, PhoneIcon } from "lucide-react"

import { siteConfig } from "@/config/site"
import { routes } from "@/lib/routes"

/**
 * Sticky mobile call-to-action bar (design-spec §2 "MobileBottomBar"). Hidden
 * from `md` up, where FloatingContact + inline CTAs take over. The third
 * button is "Thuê máy" on the rental page, "Báo giá" everywhere else.
 */
export function MobileBottomBar() {
  const pathname = usePathname()
  const onRentalPage = pathname === routes.rental()

  const thirdAction = onRentalPage
    ? { href: "#yeu-cau-thue", label: "Thuê máy" }
    : { href: "#bao-gia", label: "Báo giá" }

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t bg-background p-2.5 shadow-[0_-4px_14px_rgba(15,61,35,.08)] md:hidden"
    >
      <a
        href={siteConfig.contact.hotlineHref}
        data-event="click_call"
        data-event-location="bottom_bar"
        className="flex h-13 flex-col items-center justify-center gap-0.5 rounded-lg bg-accent text-xs font-bold text-brand-dark"
      >
        <PhoneIcon className="size-5" aria-hidden />
        Gọi ngay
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
