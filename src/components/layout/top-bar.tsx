import { useTranslations } from "next-intl"

import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { siteConfig } from "@/config/site"

/** design-spec "Header" §1 "TopBar": welcome message + language switch, nothing else. */
export function TopBar() {
  const t = useTranslations("TopBar")
  return (
    <>
      <div className="bg-brand-dark py-1.5 text-center text-xs text-on-dark-muted md:hidden">
        {t("mobileStrip", { months: siteConfig.warrantyMonths })}
      </div>
      <div className="hidden bg-brand-dark text-xs md:block">
        <div className="container-page flex h-9 items-center justify-between gap-6 py-1.5">
          <p className="font-bold tracking-[0.08em] text-white uppercase">
            {t("welcomeMessage", { name: siteConfig.legalName })}
          </p>
          <LanguageSwitcher variant="topbar" />
        </div>
      </div>
    </>
  )
}
