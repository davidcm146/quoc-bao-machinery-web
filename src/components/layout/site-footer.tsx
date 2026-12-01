import Link from "next/link"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { footerNav, siteConfig } from "@/config/site"
import type { NavItem } from "@/types/nav"

function FooterLinks({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-1">
      <strong className="mb-1.5 text-base text-white">{title}</strong>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-on-dark-muted hover:text-white">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Cached so the footer can still be prerendered (Cache Components). */
async function CurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export function SiteFooter() {
  const { contact } = siteConfig
  const allLinks = [...footerNav.products, ...footerNav.support, ...footerNav.policies]

  return (
    <footer className="mt-auto bg-brand-dark pb-16 text-sm leading-relaxed text-on-dark-muted md:pb-0">
      <div className="container-page flex flex-col gap-4 py-8 md:hidden">
        <strong className="text-lg text-white">{siteConfig.name}</strong>
        <span>{contact.address}</span>
        <span>MST: {contact.taxId}</span>
        <span>
          Hotline:{" "}
          <a href={contact.hotlineHref} className="text-on-dark-muted hover:text-white">
            {contact.hotline}
          </a>
        </span>
        <span>
          Email:{" "}
          <a href={`mailto:${contact.email}`} className="text-on-dark-muted hover:text-white">
            {contact.email}
          </a>
        </span>
        <nav aria-label="Liên kết" className="flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/12 pt-4">
          {allLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-on-dark-muted hover:text-white">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>

      <div className="container-page hidden gap-8 py-14 md:grid md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <strong className="text-lg text-white">{siteConfig.name}</strong>
          <span>{contact.address}</span>
          <span>MST: {contact.taxId}</span>
          <span>
            Hotline:{" "}
            <a href={contact.hotlineHref} className="text-on-dark-muted hover:text-white">
              {contact.hotline}
            </a>
          </span>
          <span>
            Email:{" "}
            <a href={`mailto:${contact.email}`} className="text-on-dark-muted hover:text-white">
              {contact.email}
            </a>
          </span>
        </div>

        <FooterLinks title="Sản phẩm" items={footerNav.products} />
        <FooterLinks title="Hỗ trợ" items={[...footerNav.support, ...footerNav.policies]} />

        <ImagePlaceholder label="Bản đồ Google Maps" tone="dark" className="min-h-43 rounded-xl" />
      </div>

      <div className="border-t border-white/12">
        <p className="container-page py-4 text-xs">
          © <CurrentYear /> {siteConfig.legalName}. Bảo lưu mọi quyền.
        </p>
      </div>
    </footer>
  )
}
