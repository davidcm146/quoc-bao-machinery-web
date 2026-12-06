import { PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { HeaderSearch } from "@/components/layout/header-search"
import { HeaderSearchToggle } from "@/components/layout/header-search-toggle"
import { Logo } from "@/components/layout/logo"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { TopBar } from "@/components/layout/top-bar"
import { siteConfig } from "@/config/site"

export function SiteHeader() {
  const t = useTranslations("Common")
  const { contact } = siteConfig

  return (
    <header className="sticky top-0 z-40 border-b bg-background shadow-xs">
      <TopBar />

      <div className="container-page hidden items-center gap-8 lg:flex">
        <Logo />
        <MainNav />
        <HeaderSearchToggle />
      </div>

      <div className="container-page flex h-16 items-center gap-3 lg:hidden">
        <MobileNav />
        <Logo className="mr-auto" />
        <a
          href={contact.hotlineHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("callHotlineLabel", { phone: contact.hotline })}
          className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/40 motion-reduce:hidden" />
          <PhoneIcon className="relative size-5" aria-hidden />
        </a>
      </div>
      <div className="container-page pb-2.5 lg:hidden">
        <HeaderSearch />
      </div>
    </header>
  )
}
