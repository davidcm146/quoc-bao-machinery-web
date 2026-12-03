import type { Locale, LocalizedText } from "@/types/i18n"

import type { CategorySummary } from "./schema"

/**
 * The 7 machine types the business sells. There is no categories table:
 * `products.category` stores the `code`, and the names/slugs per locale live here.
 * Changing a code requires updating existing rows; names, slugs and
 * descriptions can change freely.
 */
type ProductCategoryDefinition = {
  code: string
  /** Main product lines, shown larger on the homepage. */
  featured: boolean
  slug: LocalizedText
  name: LocalizedText
  description: LocalizedText
}

export const productCategoryDefinitions = [
  {
    code: "MULTI_DISC_SCREW_PRESS",
    featured: true,
    slug: { vi: "may-ep-bun-truc-vit-da-dia", en: "multi-disc-screw-press" },
    name: { vi: "Máy ép bùn trục vít đa đĩa", en: "Multi-Disc Screw Press" },
    description: {
      vi: "Tách nước bùn liên tục, vận hành tự động, ít tắc nghẽn và tiết kiệm nước rửa.",
      en: "Continuous, fully automatic sludge dewatering with low clogging and little wash water.",
    },
  },
  {
    code: "BELT_FILTER_PRESS",
    featured: false,
    slug: { vi: "may-ep-bun-bang-tai", en: "belt-filter-press" },
    name: { vi: "Máy ép bùn băng tải", en: "Belt Filter Press" },
    description: {
      vi: "Tách nước bùn liên tục với công suất lớn, phù hợp trạm xử lý tập trung.",
      en: "Continuous, high-capacity sludge dewatering for centralized treatment plants.",
    },
  },
  {
    code: "SUPER_SHALLOW_DAF",
    featured: true,
    slug: { vi: "thiet-bi-tuyen-noi-sieu-nong", en: "super-shallow-dissolved-air-flotation" },
    name: { vi: "Thiết bị tuyển nổi siêu nông", en: "Super-Shallow Dissolved Air Flotation (DAF)" },
    description: {
      vi: "Tách dầu mỡ và chất rắn lơ lửng bằng bọt khí mịn, bể thấp, tiết kiệm diện tích.",
      en: "Removes oil, grease and suspended solids with micro-bubbles in a low, space-saving tank.",
    },
  },
  {
    code: "DEEP_PRESSURE_DAF",
    featured: true,
    slug: { vi: "thiet-bi-tuyen-noi-ap-luc-sau", en: "deep-pressurized-flotation" },
    name: { vi: "Thiết bị tuyển nổi áp lực sâu", en: "Deep Pressurized Flotation Unit" },
    description: {
      vi: "Tuyển nổi áp lực cho nước thải tải lượng cao, tách chất rắn ổn định.",
      en: "Pressurized flotation for high-load wastewater with stable solids removal.",
    },
  },
  {
    code: "FINE_SCREEN",
    featured: false,
    slug: { vi: "thiet-bi-luoc-rac-tinh", en: "fine-screen" },
    name: { vi: "Thiết bị lược rác tinh", en: "Fine Screen" },
    description: {
      vi: "Loại bỏ rác và sợi kích thước nhỏ ở đầu hệ thống, bảo vệ thiết bị phía sau.",
      en: "Removes fine debris and fibres at the inlet to protect downstream equipment.",
    },
  },
  {
    // Rotating mesh drum (not "anti-rotation" — the code predates this fix, kept as-is
    // so it never has to change again if products already reference it).
    code: "ANTI_ROTATION_SCREEN",
    featured: false,
    slug: { vi: "thiet-bi-luoc-rac-trong-quay", en: "rotary-drum-screen" },
    name: { vi: "Thiết bị lược rác trống quay", en: "Rotary Drum Screen" },
    description: {
      vi: "Trống lưới quay liên tục, tách rác tinh lưu lượng lớn, tự làm sạch khi vận hành.",
      en: "A continuously rotating mesh drum that screens fine debris at high flow and self-cleans in operation.",
    },
  },
  {
    code: "MANURE_SEPARATOR",
    featured: false,
    slug: { vi: "may-tach-phan", en: "manure-separator" },
    name: { vi: "Máy tách phân", en: "Manure Separator" },
    description: {
      vi: "Tách phân rắn khỏi nước thải chăn nuôi bằng trục vít ép kết hợp sàng rung.",
      en: "Separates solid manure from livestock wastewater using a screw press and vibrating screen.",
    },
  },
] as const satisfies readonly ProductCategoryDefinition[]

export type ProductCategoryCode = (typeof productCategoryDefinitions)[number]["code"]

/** Tuple form so it can feed z.enum(). */
export const productCategoryCodes = productCategoryDefinitions.map((category) => category.code) as [
  ProductCategoryCode,
  ...ProductCategoryCode[],
]

export function getProductCategoryByCode(code: string) {
  return productCategoryDefinitions.find((category) => category.code === code)
}

/** Categories as shown in menus/cards/sidebars, in the page's own locale. */
export function getProductCategories(locale: Locale): CategorySummary[] {
  return productCategoryDefinitions.map((category) => ({
    code: category.code,
    slug: category.slug[locale],
    name: category.name[locale],
    description: category.description[locale],
    featured: category.featured,
  }))
}

/** The category page at `slug` in `locale` (each locale has its own slug). */
export function getProductCategoryBySlug(slug: string, locale: Locale): CategorySummary | undefined {
  const category = productCategoryDefinitions.find((c) => c.slug[locale] === slug)
  if (!category) return undefined
  return {
    code: category.code,
    slug: category.slug[locale],
    name: category.name[locale],
    description: category.description[locale],
    featured: category.featured,
  }
}
