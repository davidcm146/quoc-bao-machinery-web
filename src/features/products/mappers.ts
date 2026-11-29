/*
 * Database row → entity / read models from ./schema, for products.
 * Converts storage details into app shapes (bigint id → string, JSONB → parsed
 * with zod, `_vi` / `_en` columns → one locale), so components never see Prisma types.
 */
import { z } from "zod"

import type { Prisma, Product as ProductRow } from "@/generated/prisma/client"
import { mainImageView, parseImages, parseVideos, toImageView } from "@/lib/media"
import { faqItemSchema } from "@/types/common"
import type { Locale } from "@/types/i18n"

import { getProductCategoryByCode } from "./categories"
import type { Product, ProductDetail, ProductInputData, ProductPath, ProductSummary } from "./schema"

/** Bad JSON in the database must not break a page: fall back to no FAQs. */
const faqsSchema = z.array(faqItemSchema).catch([])

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id.toString(),
    category: row.category as Product["category"],
    nameVi: row.nameVi,
    nameEn: row.nameEn,
    slugVi: row.slugVi,
    slugEn: row.slugEn,
    descriptionVi: row.descriptionVi,
    descriptionEn: row.descriptionEn,
    specificationsVi: row.specificationsVi,
    specificationsEn: row.specificationsEn,
    faqsVi: faqsSchema.parse(row.faqsVi),
    faqsEn: faqsSchema.parse(row.faqsEn),
    images: parseImages(row.images),
    videos: parseVideos(row.videos),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

/** Columns a product card needs; queries select exactly these. */
export const productSummarySelect = {
  category: true,
  nameVi: true,
  nameEn: true,
  slugVi: true,
  slugEn: true,
  images: true,
} satisfies Prisma.ProductSelect
type ProductSummaryRow = Prisma.ProductGetPayload<{ select: typeof productSummarySelect }>

/** Returns null when the product has no page in that locale (or an unknown category code). */
export function toProductSummary(row: ProductSummaryRow, locale: Locale): ProductSummary | null {
  const category = getProductCategoryByCode(row.category)
  const slug = locale === "vi" ? row.slugVi : row.slugEn
  const name = locale === "vi" ? row.nameVi : row.nameEn
  if (!category || !slug || !name) return null

  return {
    slug,
    name,
    categorySlug: category.slug[locale],
    image: mainImageView(row.images, locale),
  }
}

/** Returns null when the product has no page in that locale (or an unknown category code). */
export function toProductDetail(row: ProductRow, locale: Locale): ProductDetail | null {
  const category = getProductCategoryByCode(row.category)
  const slug = locale === "vi" ? row.slugVi : row.slugEn
  const name = locale === "vi" ? row.nameVi : row.nameEn
  if (!category || !slug || !name) return null

  return {
    id: row.id.toString(),
    category: category.code,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    locale,
    slug,
    name,
    description: locale === "vi" ? row.descriptionVi : row.descriptionEn,
    specifications: locale === "vi" ? row.specificationsVi : row.specificationsEn,
    faqs: faqsSchema.parse(locale === "vi" ? row.faqsVi : row.faqsEn),
    images: parseImages(row.images).map((image) => toImageView(image, locale)),
    videos: parseVideos(row.videos),
    categorySlug: category.slug[locale],
    categoryName: category.name[locale],
    slugs: { vi: row.slugVi, en: row.nameEn ? row.slugEn : null },
  }
}

export const productPathSelect = {
  category: true,
  slugVi: true,
  slugEn: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect
type ProductPathRow = Prisma.ProductGetPayload<{ select: typeof productPathSelect }>

export function toProductPath(row: ProductPathRow, locale: Locale): ProductPath | null {
  const category = getProductCategoryByCode(row.category)
  const slug = locale === "vi" ? row.slugVi : row.slugEn
  if (!category || !slug) return null

  return { categorySlug: category.slug[locale], slug, updatedAt: row.updatedAt }
}

/** Validated form data → columns for create/update. */
export function toProductWriteData(data: ProductInputData) {
  return {
    category: data.category,
    nameVi: data.nameVi,
    nameEn: data.nameEn,
    slugVi: data.slugVi,
    slugEn: data.slugEn,
    descriptionVi: data.descriptionVi,
    descriptionEn: data.descriptionEn,
    specificationsVi: data.specificationsVi,
    specificationsEn: data.specificationsEn,
    faqsVi: data.faqsVi,
    faqsEn: data.faqsEn,
    images: data.images,
    videos: data.videos,
  } satisfies Prisma.ProductCreateInput
}
