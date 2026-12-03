import { ClipboardCheckIcon, FileTextIcon, ShieldCheckIcon, TruckIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { siteConfig } from "@/config/site"

const items = [
  { icon: ClipboardCheckIcon, key: "survey" },
  { icon: FileTextIcon, key: "quote" },
  { icon: TruckIcon, key: "installation" },
  { icon: ShieldCheckIcon, key: "warranty" },
] as const

/** USP strip overlapping the hero bottom edge. */
export function TrustStrip() {
  const t = useTranslations("TrustStrip")

  return (
    <section aria-label={t("ariaLabel")} className="relative z-10 container-page -mt-8">
      <ul className="grid grid-cols-2 gap-3 rounded-xl border bg-card p-3 shadow-md md:p-4 lg:grid-cols-4">
        {items.map(({ icon: Icon, key }) => (
          <li key={key} className="flex items-center gap-3 rounded-lg p-2 md:p-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-bold text-brand-dark">
                {t(`${key}.title`, { months: siteConfig.warrantyMonths })}
              </span>
              <span className="text-xs text-muted-foreground">
                {t(`${key}.text`, { hotline: siteConfig.contact.hotline })}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
