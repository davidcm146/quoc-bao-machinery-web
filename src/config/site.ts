import { getProductCategories, getProductCategoryBySlug } from "@/features/products/categories"
import { routes } from "@/lib/routes"
import type { NavItem } from "@/types/nav"
import type { Locale } from "@/types/i18n"

/**
 * Global site configuration.
 *
 * Contact and legal info from "Hồ sơ năng lực Quốc Bảo 2026" (company profile PDF).
 * Any value still wrapped in [BRACKETS] has no source in that profile yet.
 * Later these values will be editable from the Admin ("Thông tin chung").
 */

export const siteConfig = {
  name: "Quốc Bảo",
  shortName: "Quốc Bảo",
  legalName: "Công ty TNHH Cơ khí Môi trường Quốc Bảo",
  tagline: "Máy ép bùn trục vít đa đĩa, tuyển nổi siêu nông",
  description:
    "Cung cấp, cho thuê, lắp đặt máy ép bùn trục vít đa đĩa, thiết bị tuyển nổi siêu nông và thiết bị xử lý nước thải. Khảo sát miễn phí, báo giá trong ngày.",
  keywords: [
    "máy ép bùn",
    "máy ép bùn trục vít đa đĩa",
    "máy ép bùn băng tải",
    "thiết bị tuyển nổi siêu nông",
    "thiết bị tuyển nổi áp lực",
    "thiết bị lược rác tinh",
    "thiết bị phản ứng siêu tốc",
    "cho thuê máy ép bùn",
    "thiết bị xử lý nước thải",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  locale: "vi_VN",
  language: "vi",

  contact: {
    hotline: "038 48 48 188",
    hotlineHref: "tel:+84384848188",
    email: "quocbaomoitruongvn@gmail.com",
    zalo: "097 261 6093",
    zaloHref: "https://zalo.me/0972616093",
    address: "122/2 Đường TL41, Khu phố 1, Phường An Phú Đông, TP. Hồ Chí Minh",
    mapsDirectionsHref: "https://maps.app.goo.gl/cNMDykUDJngMEyEo8",
    taxId: "0314228598",
    workingHours: "Thứ 2 - Thứ 7: 7:30 - 17:00",
  },

  warrantyMonths: "18",

  social: {
    facebook: "",
    tiktok: "https://www.tiktok.com/@quocbaomachinery",
    zalo: "",
    linkedin: "",
  },
} as const

/**
 * Main navigation (design-spec v2 §3 "Shell"). `title` here is a key into the
 * `Nav` message namespace (messages/{locale}.json), not display text — the two
 * consumers (MainNav, MobileNav) translate it with `useTranslations("Nav")`.
 */
export const mainNav: NavItem[] = [
  { title: "home", href: "/" },
  { title: "about", href: "/gioi-thieu" },
  { title: "products", href: "/san-pham" },
  { title: "rental", href: routes.rental() },
  { title: "news", href: "/tin-tuc" },
  { title: "contact", href: "/lien-he" },
]

/** Product categories as nav links (header dropdown, mobile menu, footer, sidebar), in `locale`. */
export function getProductCategoryNav(locale: Locale): NavItem[] {
  return getProductCategories(locale).map((category) => ({
    title: category.name,
    href: routes.category(category.slug),
    description: category.description,
  }))
}

export function getProductCategory(slug: string, locale: Locale) {
  return getProductCategoryBySlug(slug, locale)
}

/**
 * Footer link groups, in `locale`. `support`/`policies` titles are keys into the
 * `Nav`/`Footer` message namespaces (same convention as `mainNav`), not display text.
 */
export function getFooterNav(locale: Locale) {
  return {
    /** Footer's "Sản phẩm" column only has room for 4 lines (design-spec v2). */
    products: getProductCategoryNav(locale).slice(0, 4),
    support: [
      { title: "rental", href: routes.rental() },
      { title: "news", href: "/tin-tuc" },
    ],
    policies: [
      { title: "policyWarranty", href: "/chinh-sach-bao-hanh" },
      { title: "policyPrivacy", href: "/chinh-sach-bao-mat" },
    ],
  } satisfies Record<string, NavItem[]>
}
