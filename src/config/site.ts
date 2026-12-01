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
  tagline: "Máy ép bùn khung bản, băng tải, trục vít",
  description:
    "Cung cấp, cho thuê và lắp đặt máy ép bùn khung bản, băng tải, trục vít cho hệ thống xử lý nước thải công nghiệp và sinh hoạt. Khảo sát miễn phí, báo giá trong ngày, bảo hành rõ ràng.",
  keywords: [
    "máy ép bùn",
    "máy ép bùn khung bản",
    "máy ép bùn băng tải",
    "máy ép bùn trục vít",
    "cho thuê máy ép bùn",
    "bồn pha hóa chất",
    "bơm bùn",
    "vải lọc máy ép bùn",
    "xử lý nước thải",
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
 * Product categories (menus, homepage, sidebar, sitemap).
 * Typed as the entity's read model so this list can be swapped for a DB query
 * (TODO: Admin-managed categories) without touching the components.
 */
export const productCategories: CategorySummary[] = [
  {
    slug: "may-ep-bun-khung-ban",
    name: "Máy ép bùn khung bản",
    description: "Độ khô bùn cao, phù hợp bùn công nghiệp, vận hành theo mẻ.",
    keySpecLabel: { label: "Diện tích lọc", unit: "m²" },
  },
  {
    slug: "may-ep-bun-bang-tai",
    name: "Máy ép bùn băng tải",
    description: "Vận hành liên tục, công suất lớn cho trạm xử lý tập trung.",
    keySpecLabel: { label: "Khổ băng", unit: "mm" },
  },
  {
    slug: "may-ep-bun-truc-vit",
    name: "Máy ép bùn trục vít",
    description: "Nhỏ gọn, ít tiêu hao nước rửa, tự động hoàn toàn.",
    keySpecLabel: { label: "Công suất", unit: "kg DS/h" },
  },
  {
    slug: "bon-pha-hoa-chat",
    name: "Bồn pha hóa chất",
    description: "Pha polymer, PAC định lượng cho máy ép bùn.",
    keySpecLabel: { label: "Dung tích", unit: "L" },
  },
  {
    slug: "bom-bun",
    name: "Bơm bùn",
    description: "Bơm trục vít, bơm màng cấp bùn ổn định.",
    keySpecLabel: { label: "Lưu lượng", unit: "m³/h" },
  },
  {
    slug: "vai-loc-tam-loc",
    name: "Vải lọc, tấm lọc",
    description: "Vải lọc, tấm lọc thay thế đủ kích thước.",
    keySpecLabel: { label: "Kích thước", unit: "mm" },
  },
  {
    slug: "phu-tung-thay-the",
    name: "Phụ tùng thay thế",
    description: "Linh kiện chính hãng, có sẵn kho.",
    keySpecLabel: { label: "Tương thích model" },
  },
]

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
  products: [
    productCategoryNav[0],
    productCategoryNav[1],
    productCategoryNav[2],
    { title: "Phụ tùng, vải lọc", href: routes.category("vai-loc-tam-loc") },
  ],
  support: [
    { title: "Cho thuê máy", href: routes.rental() },
    { title: "Tin tức", href: "/tin-tuc" },
  ],
  policies: [
    { title: "Chính sách bảo hành", href: "/chinh-sach-bao-hanh" },
    { title: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  ],
} satisfies Record<string, NavItem[]>
