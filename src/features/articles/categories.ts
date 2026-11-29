import type { LocalizedText } from "@/types/i18n"

/**
 * Article categories. There is no categories table: `articles.category` stores
 * the `code`, and the names per locale live here.
 */
type ArticleCategoryDefinition = {
  code: string
  name: LocalizedText
}

export const articleCategoryDefinitions = [
  { code: "EVENT", name: { vi: "Sự kiện", en: "Events" } },
  { code: "PRODUCT", name: { vi: "Sản phẩm", en: "Products" } },
  { code: "PROJECT", name: { vi: "Dự án", en: "Projects" } },
] as const satisfies readonly ArticleCategoryDefinition[]

export type ArticleCategoryCode = (typeof articleCategoryDefinitions)[number]["code"]

/** Tuple form so it can feed z.enum(). */
export const articleCategoryCodes = articleCategoryDefinitions.map((category) => category.code) as [
  ArticleCategoryCode,
  ...ArticleCategoryCode[],
]

export function getArticleCategoryByCode(code: string) {
  return articleCategoryDefinitions.find((category) => category.code === code)
}
