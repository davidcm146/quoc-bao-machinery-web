import { productCategoryDefinitions } from "@/features/products/categories"
import type { CategorySummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import type { NavItem } from "@/types/nav"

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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "vi_VN",
  language: "vi",

  contact: {
    hotline: "038 48 48 188",
    hotlineHref: "tel:+84384848188",
    email: "quocbaomoitruongvn@gmail.com",
    zalo: "097 261 6093",
    zaloHref: "https://zalo.me/0972616093",
    address: "122/2 Đường TL41, Khu phố 1, Phường An Phú Đông, TP. Hồ Chí Minh",
    taxId: "0314228598",
    workingHours: "Thứ 2 - Thứ 7: 7:30 - 17:30",
  },

  warrantyMonths: "18",

  social: {
    facebook: "",
    youtube: "",
  },
} as const

/** Main navigation (design-spec v2 §3 "Shell") */
export const mainNav: NavItem[] = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: "/gioi-thieu" },
  { title: "Sản phẩm", href: "/san-pham" },
  { title: "Cho thuê máy", href: routes.rental() },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Liên hệ", href: "/lien-he" },
]

/**
 * Product categories (menus, homepage, sidebar, sitemap): the Vietnamese view of
 * the 7 machine types defined in features/products/categories.ts.
 */
export const productCategories: CategorySummary[] = productCategoryDefinitions.map((category) => ({
  slug: category.slug.vi,
  name: category.name.vi,
  description: category.description.vi,
}))

/** The same categories as nav links (header dropdown, mobile menu, footer, sidebar). */
export const productCategoryNav: NavItem[] = productCategories.map((category) => ({
  title: category.name,
  href: routes.category(category.slug),
  description: category.description,
}))

export function getProductCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug)
}

export const footerNav = {
  /** Footer's "Sản phẩm" column only has room for 4 lines (design-spec v2). */
  products: productCategoryNav.slice(0, 4),
  support: [
    { title: "Cho thuê máy", href: routes.rental() },
    { title: "Tin tức", href: "/tin-tuc" },
  ],
  policies: [
    { title: "Chính sách bảo hành", href: "/chinh-sach-bao-hanh" },
    { title: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  ],
} satisfies Record<string, NavItem[]>
