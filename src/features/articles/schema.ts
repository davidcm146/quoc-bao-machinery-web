import { z } from "zod"

import {
  faqItemSchema,
  idSchema,
  imageSchema,
  serverManagedKeys,
  slugSchema,
  timestampsSchema,
  type ImageView,
} from "@/types/common"

import { articleCategoryCodes } from "./categories"

/* Mirrors the `articles` table. `_vi` fields are required, `_en` fields are optional. */

export const articleCategorySchema = z.enum(articleCategoryCodes)

export const articleSchema = z.object({
  id: idSchema,
  category: articleCategorySchema,
  titleVi: z.string().trim().min(1).max(200),
  titleEn: z.string().trim().max(200).nullable(),
  slugVi: slugSchema.max(220),
  slugEn: slugSchema.max(220).nullable(),
  excerptVi: z.string().trim().max(300).nullable(),
  excerptEn: z.string().trim().max(300).nullable(),
  /** Rich text HTML; H2/H3 headings feed the table of contents. */
  contentVi: z.string().min(1),
  contentEn: z.string().nullable(),
  faqsVi: z.array(faqItemSchema),
  faqsEn: z.array(faqItemSchema),
  /** First image is the cover (lists, share image); images inside the content are in the HTML. */
  images: z.array(imageSchema),
  /** "Thời gian đăng" = createdAt, "Thời gian sửa gần nhất" = updatedAt. */
  ...timestampsSchema.shape,
})
export type Article = z.infer<typeof articleSchema>

/** Admin create/update form. */
export const articleInputSchema = articleSchema.omit(serverManagedKeys)
export type ArticleInput = z.infer<typeof articleInputSchema>

/* ---- Read models: one locale, only the fields a list or card renders ---- */

/** Article as shown in lists ("Tin tức & kiến thức", projects, related posts). */
export type ArticleSummary = Pick<Article, "category" | "createdAt"> & {
  slug: string
  title: string
  excerpt: string | null
  /** Cover image, or null to show a placeholder. */
  image: ImageView | null
}
