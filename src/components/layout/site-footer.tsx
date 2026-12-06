import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"
import Image from "next/image"

import { Link } from "@/i18n/navigation"
import { getFooterNav, mainNav, siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { getCurrentYear } from "@/lib/current-year"
import { cn } from "@/lib/utils"

type ResolvedLink = { href: string; label: string }

const SOCIAL_LABELS: Record<keyof typeof siteConfig.social, string> = {
  facebook: "f",
  tiktok: "T",
  zalo: "Z",
  linkedin: "in",
}

function FooterLinks({ title, items }: { title: string; items: ResolvedLink[] }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-1.5">
      <strong className="mb-1 text-[15px] tracking-[0.06em] text-white uppercase">{title}</strong>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-[13px] tracking-[0.03em] whitespace-nowrap text-on-dark-muted uppercase hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export async function SiteFooter() {
  const { contact } = siteConfig
  const locale = await getTypedLocale()
  const footerNav = getFooterNav(locale)
  const t = await getTranslations("Footer")
  const tNav = await getTranslations("Nav")
  const year = await getCurrentYear()

  const aboutLinks: ResolvedLink[] = mainNav.map((item) => ({ href: item.href, label: tNav(item.title) }))
  const productLinks: ResolvedLink[] = footerNav.products.map((item) => ({ href: item.href, label: item.title }))
  const policyLinks: ResolvedLink[] = footerNav.policies.map((item) => ({ href: item.href, label: t(item.title) }))

  return (
    <footer className="mt-auto border-t border-white/12 bg-brand-dark pb-16 text-sm leading-relaxed text-on-dark-muted md:pb-0">
      <div className="container-page flex flex-col gap-4 py-8 md:hidden">
        <strong className="text-lg text-white">{siteConfig.name}</strong>
        <span>{contact.address}</span>
        <span>
          {t("taxId")}: {contact.taxId}
        </span>
        <span>
          {t("hotline")}:{" "}
          <a
            href={contact.hotlineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-dark-muted hover:text-white"
          >
            {contact.hotline}
          </a>
        </span>
        <span>
          {t("email")}:{" "}
          <a
            href={`mailto:${contact.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-dark-muted hover:text-white"
          >
            {contact.email}
          </a>
        </span>
        <nav
          aria-label={t("linksLabel")}
          className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/12 pt-4"
        >
          {[...aboutLinks, ...productLinks, ...policyLinks].map((item) => (
            <Link key={item.href} href={item.href} className="text-on-dark-muted hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="container-page hidden gap-8 py-14 md:grid md:grid-cols-[1.75fr_1.2fr_1fr_1fr]">
        <div className="flex flex-col items-center gap-4.5 pr-3 text-center">
          <Image
            src="/brand/logo.jpg"
            alt={siteConfig.legalName}
            width={128}
            height={128}
            className="size-32 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,.08)]"
          />
          <p className="max-w-80 text-base leading-relaxed text-[#E6EEF7]">{t("slogan")}</p>
        </div>

        <FooterLinks title={t("aboutHeading")} items={aboutLinks} />
        <FooterLinks title={t("productsHeading")} items={productLinks} />

        <div className="flex flex-col gap-2.5">
          <strong className="text-[15px] tracking-[0.06em] text-white uppercase">{t("contactHeading")}</strong>
          <span className="flex items-center gap-2">
            <PhoneIcon className="size-4 shrink-0 text-gold" aria-hidden />
            <a href={contact.hotlineHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {contact.hotline}
            </a>
          </span>
          <span className="flex items-center gap-2">
            <MailIcon className="size-4 shrink-0 text-gold" aria-hidden />
            <a href={`mailto:${contact.email}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {contact.email}
            </a>
          </span>
          <span className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            {contact.address}
          </span>
          <div className="mt-2 flex items-center gap-2.5">
            {Object.entries(siteConfig.social).map(([key, href]) => (
              <a
                key={key}
                href={href || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={key}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border border-white/30 text-[13px] font-extrabold text-white",
                  "hover:border-gold hover:text-gold"
                )}
              >
                {SOCIAL_LABELS[key as keyof typeof siteConfig.social]}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4 text-xs">
          <p className="uppercase">{t("copyright", { year, legalName: siteConfig.legalName })}</p>
          <nav aria-label={t("linksLabel")} className="flex flex-wrap gap-x-4 gap-y-1">
            {policyLinks.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
