import { z } from "zod"

import { idSchema, imageSchema, serverManagedKeys, slugSchema, timestampsSchema } from "@/types/common"
import { seoFieldsSchema } from "@/types/seo"

/* News posts (tech-spec v2 §2 "Posts") */

export const articleCategorySchema = z.enum(["tin-san-pham", "tin-su-kien", "tin-du-an"])
export type ArticleCategory = z.infer<typeof articleCategorySchema>

export const ARTICLE_CATEGORY_LABEL: Record<ArticleCategory, string> = {
  "tin-san-pham": "Tin sản phẩm",
  "tin-su-kien": "Tin sự kiện",
  "tin-du-an": "Tin dự án",
}

/** draft = "Lưu nháp", published = "Xuất bản", hidden = "Ẩn". */
export const articleStatusSchema = z.enum(["draft", "published", "hidden"])
export type ArticleStatus = z.infer<typeof articleStatusSchema>

export const articleSchema = z.object({
  id: idSchema,
  slug: slugSchema,
  title: z.string().trim().min(1),
  category: articleCategorySchema,
  /** Only meaningful for `tin-du-an`, used by the "Dự án theo ngành" filter. */
  industry: z.string().trim().optional(),
  excerpt: z.string().trim(),
  coverImage: imageSchema.optional(),
  /** Rich text HTML; H2/H3 headings feed the table of contents. */
  content: z.string(),
  authorName: z.string().trim().min(1),
  status: articleStatusSchema,
  /** Set when first published; `updatedAt` is shown as "Cập nhật". */
  publishedAt: z.date().nullable(),
  /** Admin-pinned to "Tin hot"; falls back to sorting by `views`. */
  isHot: z.boolean().default(false),
  views: z.number().int().default(0),
  /** "Sản phẩm liên quan" block inside the article. */
  relatedProductIds: z.array(idSchema).default([]),
  seo: seoFieldsSchema,
  ...timestampsSchema.shape,
})
export type Article = z.infer<typeof articleSchema>

export const articleInputSchema = articleSchema.omit(serverManagedKeys)
export type ArticleInput = z.infer<typeof articleInputSchema>

/** Article as shown in lists (home teaser, category grid, "Tin hot", "Tin xem nhiều"). */
export type ArticleSummary = Pick<
  Article,
  "slug" | "title" | "excerpt" | "category" | "publishedAt" | "isHot"
>
