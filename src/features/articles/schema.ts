import { z } from "zod"

import {
  faqItemSchema,
  idSchema,
  imageSchema,
  slugSchema,
  timestampsSchema,
  type FaqItem,
  type ImageView,
} from "@/types/common"
import type { LocalePaths } from "@/lib/seo"
import type { Locale } from "@/types/i18n"

import { articleCategoryDefinitions, articleCategoryCodes } from "./categories"

/* Mirrors the `articles` table. `_vi` fields are required, `_en` fields are optional. */

/** TipTap's "empty" state still saves as `<p></p>`, which `.min(1)` alone treats as content. */
const nonEmptyHtml = (message: string) =>
  z
    .string()
    .trim()
    .refine((html) => html.replace(/<[^>]*>/g, "").trim().length > 0, message)

export const articleCategorySchema = z.enum(articleCategoryCodes)
export type ArticleCategory = z.infer<typeof articleCategorySchema>

/** Vietnamese label for each article category code, e.g. "EVENT" → "Sự kiện". */
export const ARTICLE_CATEGORY_LABEL: Record<ArticleCategory, string> = Object.fromEntries(
  articleCategoryDefinitions.map((category) => [category.code, category.name.vi])
) as Record<ArticleCategory, string>

export const articleSchema = z.object({
  id: idSchema,
  category: articleCategorySchema,
  titleVi: z.string().trim().min(1, "Vui lòng nhập tiêu đề bài viết").max(200),
  titleEn: z.string().trim().max(200),
  slugVi: slugSchema.max(220),
  slugEn: slugSchema.max(220),
  excerptVi: z.string().trim().max(300).nullable(),
  excerptEn: z.string().trim().max(300),
  /** Rich text HTML; H2/H3 headings feed the table of contents. */
  contentVi: nonEmptyHtml("Vui lòng nhập nội dung bài viết"),
  contentEn: z.string(),
  faqsVi: z.array(faqItemSchema),
  faqsEn: z.array(faqItemSchema),
  /** First image is the cover (lists, share image); images inside the content are in the HTML. */
  images: z.array(imageSchema),
  /** "Thời gian đăng" = createdAt, "Thời gian sửa gần nhất" = updatedAt. */
  ...timestampsSchema.shape,
})

export type Article = z.infer<typeof articleSchema>

/* ---- Admin create/update form -------------------------------------- */

/** Optional text input: an empty box is stored as NULL. */
const optionalText = (max?: number) =>
  (max ? z.string().trim().max(max) : z.string().trim())
    .nullable()
    .transform((value: string | null) => value || null)

const optionalSlug = z
  .union([z.literal(""), slugSchema.max(220)])
  .nullable()
  .transform((value: string | null) => value || null)

export const articleInputSchema = z
  .object({
    category: articleCategorySchema,
    titleVi: articleSchema.shape.titleVi,
    titleEn: optionalText(200),
    slugVi: articleSchema.shape.slugVi,
    slugEn: optionalSlug,
    excerptVi: optionalText(300),
    excerptEn: optionalText(300),
    contentVi: nonEmptyHtml("Vui lòng nhập nội dung bài viết"),
    contentEn: optionalText(),
    faqsVi: z.array(faqItemSchema).default([]),
    faqsEn: z.array(faqItemSchema).default([]),
    images: z.array(imageSchema).default([]),
  })
  .superRefine(
    (
      article: {
        titleEn: string | null
        slugEn: string | null
      },
      ctx: z.RefinementCtx
    ) => {
      // The English page exists only when it has both a title and a slug.
      if ((article.titleEn === null) !== (article.slugEn === null)) {
        ctx.addIssue({
          code: "custom",
          path: [article.titleEn === null ? "titleEn" : "slugEn"],
          message: "Nhập cả tiêu đề và slug tiếng Anh, hoặc để trống cả hai",
        })
      }
    }
  )

/** What the form sends. */
export type ArticleInput = z.input<typeof articleInputSchema>

/** What mutations receive after validation (empty strings already turned into null). */
export type ArticleInputData = z.output<typeof articleInputSchema>

/* ---- Admin list filters -------------------------------------------- */

export const articleListFilterSchema = z.object({
  category: articleCategorySchema.optional(),
  /** Matches the Vietnamese or English title, case-insensitive. */
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

export type ArticleListFilter = z.input<typeof articleListFilterSchema>

export type ArticleList = {
  items: Article[]
  total: number
  page: number
  pageSize: number
}

/* ---- Read models: one locale, only the fields a list or card renders ---- */

/** Options for public article lists (news page, category page, related articles). */
export type ArticleSummaryQuery = {
  locale: Locale
  category?: ArticleCategory
  /** Newest first; omit for all. */
  limit?: number
  /** Leave this article out, e.g. the current one under "other articles". */
  excludeId?: string
  /** 1-based; paginates instead of `limit` when given (category page). */
  page?: number
  pageSize?: number
}

/** Article as shown in lists ("Tin tức & kiến thức", projects, related posts). */
export type ArticleSummary = Pick<Article, "category" | "createdAt"> & {
  slug: string
  title: string
  excerpt: string | null
  /** Cover image, or null to show a placeholder. */
  image: ImageView | null
}

/** Article detail page in one locale. */
export type ArticleDetail = Pick<Article, "id" | "category" | "createdAt" | "updatedAt"> & {
  locale: Locale
  slug: string
  title: string
  excerpt: string | null
  content: string
  faqs: FaqItem[]
  images: ImageView[]
  /** This article's slug in each locale (null = no page in that locale): hreflang, language switcher. */
  slugs: Record<Locale, string | null>
}

/** One article URL per locale, for the sitemap and generateStaticParams. */
export type ArticlePath = {
  slug: string
  updatedAt: Date
  /** The same article in every locale it is translated into (hreflang in the sitemap). */
  paths: LocalePaths
}
