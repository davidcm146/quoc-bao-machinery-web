import type { Prisma, Article as ArticleRow } from "@/generated/prisma/client"

import { mainImageView, parseImages, toImageView } from "@/lib/media"
import { sanitizeArticleHtml } from "@/lib/sanitize-article-html"
import { articlePaths } from "@/lib/seo"
import { faqItemSchema } from "@/types/common"
import { pickLocale, type Locale } from "@/types/i18n"

import type { Article, ArticleDetail, ArticleInputData, ArticlePath, ArticleSummary } from "./schema"

import { z } from "zod"

/** Bad JSON in the database must not break a page: fall back to no FAQs. */
const faqsSchema = z.array(faqItemSchema).catch([])

/** The English page exists only when it has both a title and a slug. */
function hasEnglishPage(row: { titleEn: string | null; slugEn: string | null }): boolean {
  return Boolean(row.titleEn && row.slugEn)
}

/** Slug and title in `locale`, or null when the article has no page there. */
function pageIn(
  row: { titleVi: string; titleEn: string | null; slugVi: string; slugEn: string | null },
  locale: Locale
): { slug: string; title: string } | null {
  if (locale === "en" && !hasEnglishPage(row)) return null
  return {
    slug: pickLocale(locale, { vi: row.slugVi, en: row.slugEn ?? "" }),
    title: pickLocale(locale, { vi: row.titleVi, en: row.titleEn ?? "" }),
  }
}

/** Database row → Article entity. */
export function toArticle(row: ArticleRow): Article {
  return {
    id: row.id.toString(),
    category: row.category as Article["category"],
    titleVi: row.titleVi,
    titleEn: row.titleEn ?? "",
    slugVi: row.slugVi,
    slugEn: row.slugEn ?? "",
    excerptVi: row.excerptVi,
    excerptEn: row.excerptEn ?? "",
    // Sanitized on read too: this feeds the Admin rich-text editor directly, and
    // unsanitized markup would run there (in TipTap's own editable DOM) as much
    // as on the public page.
    contentVi: sanitizeArticleHtml(row.contentVi),
    contentEn: row.contentEn ? sanitizeArticleHtml(row.contentEn) : "",
    faqsVi: faqsSchema.parse(row.faqsVi),
    faqsEn: faqsSchema.parse(row.faqsEn),
    images: parseImages(row.images),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

/** Validated form data → Prisma columns for create/update. */
export function toArticleWriteData(data: ArticleInputData) {
  return {
    category: data.category,
    titleVi: data.titleVi,
    titleEn: data.titleEn || null,
    slugVi: data.slugVi,
    slugEn: data.slugEn || null,
    excerptVi: data.excerptVi,
    excerptEn: data.excerptEn || null,
    // Admin-authored HTML is rendered with dangerouslySetInnerHTML on the public
    // article page: sanitize to the rich-text editor's own tag/attribute set
    // before it ever reaches the database (stored XSS otherwise).
    contentVi: sanitizeArticleHtml(data.contentVi),
    contentEn: data.contentEn ? sanitizeArticleHtml(data.contentEn) : null,
    faqsVi: data.faqsVi,
    faqsEn: data.faqsEn,
    images: data.images,
  } satisfies Prisma.ArticleCreateInput
}

/* ---- Public: one locale, null when the article has no page in it ----- */

export const articleSummarySelect = {
  category: true,
  titleVi: true,
  titleEn: true,
  slugVi: true,
  slugEn: true,
  excerptVi: true,
  excerptEn: true,
  images: true,
  createdAt: true,
} satisfies Prisma.ArticleSelect
type ArticleSummaryRow = Prisma.ArticleGetPayload<{ select: typeof articleSummarySelect }>

export function toArticleSummary(row: ArticleSummaryRow, locale: Locale): ArticleSummary | null {
  const page = pageIn(row, locale)
  if (!page) return null

  return {
    category: row.category as Article["category"],
    createdAt: row.createdAt,
    slug: page.slug,
    title: page.title,
    excerpt: pickLocale(locale, { vi: row.excerptVi, en: row.excerptEn }),
    image: mainImageView(row.images, locale),
  }
}

export function toArticleDetail(row: ArticleRow, locale: Locale): ArticleDetail | null {
  const page = pageIn(row, locale)
  if (!page) return null

  return {
    id: row.id.toString(),
    category: row.category as Article["category"],
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    locale,
    ...page,
    excerpt: pickLocale(locale, { vi: row.excerptVi, en: row.excerptEn }),
    // Sanitized again here (not just on save): defense in depth for any row
    // written before this check existed, or by a path that skipped it.
    content: sanitizeArticleHtml(pickLocale(locale, { vi: row.contentVi, en: row.contentEn ?? "" })),
    faqs: faqsSchema.parse(pickLocale(locale, { vi: row.faqsVi, en: row.faqsEn })),
    images: parseImages(row.images).map((image) => toImageView(image, locale)),
    slugs: { vi: row.slugVi, en: hasEnglishPage(row) ? row.slugEn : null },
  }
}

export const articlePathSelect = {
  titleVi: true,
  titleEn: true,
  slugVi: true,
  slugEn: true,
  updatedAt: true,
} satisfies Prisma.ArticleSelect
type ArticlePathRow = Prisma.ArticleGetPayload<{ select: typeof articlePathSelect }>

export function toArticlePath(row: ArticlePathRow, locale: Locale): ArticlePath | null {
  const page = pageIn(row, locale)
  if (!page) return null

  return {
    slug: page.slug,
    updatedAt: row.updatedAt,
    paths: articlePaths({ vi: row.slugVi, en: hasEnglishPage(row) ? row.slugEn : null }),
  }
}
