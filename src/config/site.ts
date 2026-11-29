import { productCategoryDefinitions } from "@/features/products/categories"
import type { CategorySummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import type { NavItem } from "@/types/nav"

/**
 * Global site configuration.
 *
 * Every value wrapped in [BRACKETS] is a placeholder from the Option C mockup
 * and must be replaced with the client's real information before launch.
 * Later these values will be editable from the Admin ("Thông tin chung").
 */

export const siteConfig = {
  name: "[TÊN CÔNG TY]",
  shortName: "[TÊN CÔNG TY]",
  legalName: "[TÊN PHÁP LÝ CÔNG TY]",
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
    hotline: "[HOTLINE]",
    hotlineHref: "tel:+84000000000",
    email: "[EMAIL]",
    zalo: "[SỐ ZALO]",
    zaloHref: "https://zalo.me/0000000000",
    address: "[ĐỊA CHỈ]",
    taxId: "[MÃ SỐ THUẾ]",
    workingHours: "Thứ 2 - Thứ 7: 7:30 - 17:30",
  },

  warrantyMonths: "[xx]",

  social: {
    facebook: "",
    youtube: "",
  },
} as const

/** Main navigation (proposal §2.1 – includes "Cho thuê máy") */
export const mainNav: NavItem[] = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: "/gioi-thieu" },
  { title: "Sản phẩm", href: "/san-pham" },
  { title: "Cho thuê máy", href: "/cho-thue-may" },
  { title: "Dự án", href: "/du-an" },
  { title: "Kiến thức", href: "/kien-thuc" },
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
  support: [
    { title: "Cho thuê máy", href: "/cho-thue-may" },
    { title: "Dự án đã thực hiện", href: "/du-an" },
    { title: "Kiến thức", href: "/kien-thuc" },
    { title: "Liên hệ", href: "/lien-he" },
  ],
  policies: [
    { title: "Chính sách bảo hành", href: "/chinh-sach-bao-hanh" },
    { title: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  ],
} satisfies Record<string, NavItem[]>
