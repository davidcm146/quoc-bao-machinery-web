import { PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { siteConfig } from "@/config/site"

/**
 * Fixed Zalo + call buttons shown on every page (proposal §2.1).
 * TODO(analytics): fire `click_zalo` / `click_call` events here (proposal §5.1).
 */
export function FloatingContact() {
  const t = useTranslations("Common")
  const { contact } = siteConfig
  return (
    <div className="fixed right-4 bottom-4 z-40 hidden flex-col items-center gap-3 md:right-6 md:bottom-6 md:flex">
      <a
        href={contact.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("zaloChat")}
        className="flex size-14 items-center justify-center rounded-full bg-zalo text-xs font-bold text-zalo-foreground shadow-lg transition-transform hover:scale-105"
      >
        Zalo
      </a>
      <a
        href={contact.hotlineHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("callLabel", { phone: contact.hotline })}
        className="relative flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        <span
          className="absolute inset-0 animate-ping rounded-full bg-primary/40 motion-reduce:hidden"
          aria-hidden
        />
        <PhoneIcon className="relative size-5" aria-hidden />
      </a>
    </div>
  )
}
