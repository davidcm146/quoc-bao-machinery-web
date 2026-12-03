import { getTranslations } from "next-intl/server"

import { Link } from "@/i18n/navigation"
import { MapEmbed } from "@/components/contact/map-embed"
import { getFooterNav, siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"

type ResolvedLink = { href: string; label: string }

function FooterLinks({ title, items }: { title: string; items: ResolvedLink[] }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-1">
      <strong className="mb-1.5 text-base text-white">{title}</strong>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-on-dark-muted hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Isolated in its own cached function so reading the date doesn't force the
 *  rest of the footer to opt out of static rendering (Cache Components). */
async function getCurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export async function SiteFooter() {
  const { contact } = siteConfig
  const locale = await getTypedLocale()
  const footerNav = getFooterNav(locale)
  const t = await getTranslations("Footer")
  const tNav = await getTranslations("Nav")
  const year = await getCurrentYear()

  const productLinks: ResolvedLink[] = footerNav.products.map((item) => ({ href: item.href, label: item.title }))
  const supportLinks: ResolvedLink[] = footerNav.support.map((item) => ({ href: item.href, label: tNav(item.title) }))
  const policyLinks: ResolvedLink[] = footerNav.policies.map((item) => ({ href: item.href, label: t(item.title) }))
  const allLinks = [...productLinks, ...supportLinks, ...policyLinks]

  return (
    <footer className="mt-auto bg-brand-dark pb-16 text-sm leading-relaxed text-on-dark-muted md:pb-0">
      <div className="container-page flex flex-col gap-4 py-8 md:hidden">
        <strong className="text-lg text-white">{siteConfig.name}</strong>
        <span>{contact.address}</span>
        <span>
          {t("taxId")}: {contact.taxId}
        </span>
        <span>
          {t("hotline")}:{" "}
          <a href={contact.hotlineHref} className="text-on-dark-muted hover:text-white">
            {contact.hotline}
          </a>
        </span>
        <span>
          {t("email")}:{" "}
          <a href={`mailto:${contact.email}`} className="text-on-dark-muted hover:text-white">
            {contact.email}
          </a>
        </span>
        <nav aria-label={t("linksLabel")} className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/12 pt-4">
          {allLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-on-dark-muted hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="container-page hidden gap-8 py-14 md:grid md:grid-cols-2 lg:grid-cols-4">
        <MapEmbed address={contact.address} className="min-h-43 w-full rounded-xl border-0" />

        <div className="flex flex-col gap-2">
          <strong className="text-lg text-white">{siteConfig.name}</strong>
          <span>{contact.address}</span>
          <span>
            {t("taxId")}: {contact.taxId}
          </span>
          <span>
            {t("hotline")}:{" "}
            <a href={contact.hotlineHref} className="text-on-dark-muted hover:text-white">
              {contact.hotline}
            </a>
          </span>
          <span>
            {t("email")}:{" "}
            <a href={`mailto:${contact.email}`} className="text-on-dark-muted hover:text-white">
              {contact.email}
            </a>
          </span>
        </div>

        <FooterLinks title={t("productsHeading")} items={productLinks} />
        <FooterLinks title={t("supportHeading")} items={[...supportLinks, ...policyLinks]} />
      </div>

      <div className="border-t border-white/12">
        <p className="container-page py-4 text-xs">
          {t("copyright", { year, legalName: siteConfig.legalName })}
        </p>
      </div>
    </footer>
  )
}
