import type { LocalizedText } from "@/types/i18n"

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
    featured: false,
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
    code: "ANTI_ROTATION_SCREEN",
    featured: false,
    slug: { vi: "thiet-bi-luoc-rac-chong-quay", en: "anti-rotation-screen" },
    name: { vi: "Thiết bị lược rác chống quay", en: "Anti-Rotation Screen" },
    description: {
      vi: "Lược rác tự động ở đầu vào hệ thống xử lý nước thải.",
      en: "Automatic debris screening at the wastewater treatment inlet.",
    },
  },
  {
    code: "HIGH_SPEED_REACTOR",
    featured: false,
    slug: { vi: "thiet-bi-phan-ung-sieu-toc", en: "high-speed-reactor" },
    name: { vi: "Thiết bị phản ứng siêu tốc", en: "High-Speed Reactor" },
    description: {
      vi: "Keo tụ, tạo bông nhanh trước công đoạn lắng hoặc tuyển nổi.",
      en: "Rapid coagulation and flocculation ahead of settling or flotation.",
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
