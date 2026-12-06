"use client"

import { useState } from "react"
import { ChevronRightIcon, MenuIcon, PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Link, usePathname } from "@/i18n/navigation"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { isActivePath } from "@/components/layout/main-nav"
import { getProductCategoryNav, mainNav, siteConfig } from "@/config/site"
import { useTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** Hamburger menu for < lg screens (design-spec "Drawer" / `MMenuC`). */
export function MobileNav() {
  const pathname = usePathname()
  const t = useTranslations("Nav")
  const tCommon = useTranslations("Common")
  const locale = useTypedLocale()
  const productCategoryNav = getProductCategoryNav(locale)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const rentalItem = mainNav.find((item) => item.href === routes.rental())
  const otherItems = mainNav.filter(
    (item) => item.href !== "/" && item.href !== "/san-pham" && item.href !== routes.rental()
  )

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" className="bg-accent lg:hidden" aria-label={t("openMenu")}>
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[85%] max-w-sm gap-0 overflow-y-auto">
        <SheetHeader className="border-b">
          <SheetTitle className="text-brand-dark">{siteConfig.name}</SheetTitle>
          <SheetDescription>{siteConfig.tagline}</SheetDescription>
        </SheetHeader>

        <nav aria-label={t("mobileMenuLabel")} className="flex flex-col p-2">
          <Link
            href="/"
            onClick={close}
            aria-current={isActivePath(pathname, "/") ? "page" : undefined}
            className={cn(
              "flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-brand-dark hover:bg-accent",
              isActivePath(pathname, "/") && "bg-accent text-primary"
            )}
          >
            {t("home")}
          </Link>
          {otherItems
            .filter((item) => item.href === "/gioi-thieu")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-brand-dark hover:bg-accent",
                  isActivePath(pathname, item.href) && "bg-accent text-primary"
                )}
              >
                {t(item.title)}
              </Link>
            ))}

          <Accordion
            type="single"
            collapsible
            defaultValue={pathname.startsWith("/san-pham") ? "san-pham" : undefined}
          >
            <AccordionItem value="san-pham" className="border-b-0">
              <AccordionTrigger className="rounded-md px-3 py-3 text-sm font-semibold text-brand-dark hover:bg-accent hover:no-underline">
                {t("products")}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-0.5 pt-0 pb-1 pl-3">
                <Link
                  href="/san-pham"
                  onClick={close}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-accent"
                >
                  {t("allProducts")}
                </Link>
                {productCategoryNav.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    onClick={close}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-accent"
                  >
                    {category.title}
                    <ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {rentalItem && (
            <Link
              href={rentalItem.href}
              onClick={close}
              aria-current={isActivePath(pathname, rentalItem.href) ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-brand-dark hover:bg-accent",
                isActivePath(pathname, rentalItem.href) && "bg-accent text-primary"
              )}
            >
              {t(rentalItem.title)}
              <Badge className="bg-gold text-gold-foreground">{t("serviceBadge")}</Badge>
            </Link>
          )}

          {otherItems
            .filter((item) => item.href !== "/gioi-thieu")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-brand-dark hover:bg-accent",
                  isActivePath(pathname, item.href) && "bg-accent text-primary"
                )}
              >
                {t(item.title)}
              </Link>
            ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 p-4">
          <LanguageSwitcher className="mb-1 justify-center gap-3" />
          <Button asChild size="lg" className="h-11">
            <a href={siteConfig.contact.hotlineHref} target="_blank" rel="noopener noreferrer">
              <PhoneIcon data-icon="inline-start" />
              {tCommon("callLabel", { phone: siteConfig.contact.hotline })}
            </a>
          </Button>
          <Button asChild size="lg" className="h-11 bg-zalo text-zalo-foreground hover:bg-zalo/85">
            <a href={siteConfig.contact.zaloHref} target="_blank" rel="noopener noreferrer">
              {tCommon("zaloChat")}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
