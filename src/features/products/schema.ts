import { z } from "zod"

import {
  faqItemSchema,
  idSchema,
  imageSchema,
  slugSchema,
  timestampsSchema,
  videoSchema,
  type FaqItem,
  type ImageView,
  type StoredVideo,
} from "@/types/common"
import type { Locale } from "@/types/i18n"

import { productCategoryCodes, type ProductCategoryCode } from "./categories"

/* Mirrors the `products` table. `_vi` fields are required, `_en` fields are optional. */

export const productCategorySchema = z.enum(productCategoryCodes)

export const productSchema = z.object({
  id: idSchema,
  category: productCategorySchema,
  nameVi: z.string().trim().min(1, "Vui lòng nhập tên sản phẩm").max(100),
  nameEn: z.string().trim().max(100).nullable(),
  slugVi: slugSchema.max(120),
  slugEn: slugSchema.max(120).nullable(),
  descriptionVi: z.string().nullable(),
  descriptionEn: z.string().nullable(),
  specificationsVi: z.string().nullable(), // "Thông số kỹ thuật"
  specificationsEn: z.string().nullable(),
  faqsVi: z.array(faqItemSchema),
  faqsEn: z.array(faqItemSchema),
  /** First image is the main image (cards, share image). */
  images: z.array(imageSchema),
  videos: z.array(videoSchema),
  ...timestampsSchema.shape,
})
export type Product = z.infer<typeof productSchema>

/* ---- Admin create/update form -------------------------------------- */

/** Optional text input: an empty box, null or a missing field is stored as NULL. */
const optionalText = (max?: number) =>
  (max ? z.string().trim().max(max) : z.string().trim()).nullish().transform((value) => value || null)

const optionalSlug = z
  .union([z.literal(""), slugSchema.max(120)])
  .nullish()
  .transform((value) => value || null)

export const productInputSchema = z
  .object({
    category: productCategorySchema,
    nameVi: productSchema.shape.nameVi,
    nameEn: optionalText(100),
    slugVi: productSchema.shape.slugVi,
    slugEn: optionalSlug,
    descriptionVi: optionalText(),
    descriptionEn: optionalText(),
    specificationsVi: optionalText(),
    specificationsEn: optionalText(),
    faqsVi: z.array(faqItemSchema).default([]),
    faqsEn: z.array(faqItemSchema).default([]),
    images: z.array(imageSchema).max(30, "Tối đa 30 ảnh").default([]),
    videos: z.array(videoSchema).max(10, "Tối đa 10 video").default([]),
  })
  .superRefine((product, ctx) => {
    // The English page exists only when it has both a name and a slug.
    if ((product.nameEn === null) !== (product.slugEn === null)) {
      ctx.addIssue({
        code: "custom",
        path: [product.nameEn === null ? "nameEn" : "slugEn"],
        message: "Nhập cả tên và slug tiếng Anh, hoặc để trống cả hai",
      })
    }
  })
/** What the form sends. */
export type ProductInput = z.input<typeof productInputSchema>
/** What mutations receive after validation (empty strings already turned into null). */
export type ProductInputData = z.output<typeof productInputSchema>

/** Admin list filters. */
export const productListFilterSchema = z.object({
  category: productCategorySchema.optional(),
  /** Matches the Vietnamese or English name, case-insensitive. */
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})
export type ProductListFilter = z.input<typeof productListFilterSchema>

/** One row of the Admin product table: no long text, so the list stays light. */
export type ProductListItem = Pick<
  Product,
  "id" | "category" | "nameVi" | "nameEn" | "slugVi" | "slugEn" | "createdAt" | "updatedAt"
> & {
  categoryName: string
  /** False when name_en / slug_en are empty (the product has no English page). */
  hasEnglishPage: boolean
  /** Main image (Vietnamese alt), or null. */
  image: ImageView | null
}

export type ProductList = {
  items: ProductListItem[]
  total: number
  page: number
  pageSize: number
}

/* ---- Read models: one locale, only the fields a page or card renders ---- */

/** Category as shown in menus, cards and the sidebar (from ./categories, not the database). */
export type CategorySummary = {
  slug: string
  name: string
  description: string
}

/** Options for public product lists (category page, homepage, related products). */
export type ProductSummaryQuery = {
  locale: Locale
  category?: ProductCategoryCode
  /** Newest first; omit for all. */
  limit?: number
  /** Leave this product out, e.g. the current one under "related products". */
  excludeId?: string
}

/** Product as shown on a card. */
export type ProductSummary = {
  slug: string
  name: string
  categorySlug: string
  /** Main image, or null to show a placeholder. */
  image: ImageView | null
}

/** Product page in one locale. */
export type ProductDetail = Pick<Product, "id" | "category" | "createdAt" | "updatedAt"> & {
  locale: Locale
  slug: string
  name: string
  description: string | null
  specifications: string | null
  faqs: FaqItem[]
  images: ImageView[]
  videos: StoredVideo[]
  categorySlug: string
  categoryName: string
  /** This product's slug in each locale (null = no page in that locale): hreflang, language switcher. */
  slugs: Record<Locale, string | null>
}

/** One product URL per locale, for the sitemap and generateStaticParams. */
export type ProductPath = {
  categorySlug: string
  slug: string
  updatedAt: Date
}
