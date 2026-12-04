import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import type { Prisma } from "@/generated/prisma/client"
import { requireAdmin } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { db } from "@/lib/db"
import { parseId } from "@/types/common"
import type { Locale } from "@/types/i18n"

import {
  articlePathSelect,
  articleSummarySelect,
  toArticle,
  toArticleDetail,
  toArticlePath,
  toArticleSummary,
} from "./mappers"
import {
  articleListFilterSchema,
  type Article,
  type ArticleDetail,
  type ArticleList,
  type ArticleListFilter,
  type ArticlePath,
  type ArticleSummary,
  type ArticleSummaryQuery,
} from "./schema"

/*
 * Reads for articles (events, products, projects) (Data Access Layer).
 * Used by: public pages: latest articles, articles by category, article page by slug_vi / slug_en; Admin: article list.
 *
 * Public reads: cached with "use cache", tagged `articles`. Every article write
 * calls refreshPublicPages(cacheTags.articles), so pages refresh right after an Admin
 * edit; articles only change through Admin, hence cacheLife("max"). `locale` is
 * always required so an English page can never get Vietnamese data by accident.
 *
 * Admin reads: not cached (Admin must always see the latest data), and each one
 * calls requireAdmin() itself.
 */

const isDefined = <T>(value: T | null): value is T => value !== null

/** Articles that have a page in `locale` (English needs title_en and slug_en). */
function hasPageIn(locale: Locale): Prisma.ArticleWhereInput {
  return locale === "vi" ? {} : { titleEn: { not: null }, slugEn: { not: null } }
}

/** The article page at `slug` in `locale` (uses the slug_vi / slug_en index). */
function pageAt(slug: string, locale: Locale): Prisma.ArticleWhereInput {
  return { ...hasPageIn(locale), ...(locale === "vi" ? { slugVi: slug } : { slugEn: slug }) }
}

/** Newest first: ids are auto-increment, so id order is creation order (and uses the primary key). */
const newestFirst = { id: "desc" } as const

/* ---- Public (cached) ------------------------------------------------ */

/**
 * Article cards, newest first.
 * - News page: `{ locale }`
 * - Category page: `{ locale, category }`
 * - Related articles: `{ locale, category, limit: 3, excludeId: article.id }`
 */
export async function getArticleSummaries({
  locale,
  category,
  limit,
  excludeId,
  page,
  pageSize,
}: ArticleSummaryQuery): Promise<ArticleSummary[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.articles)

  const excluded = excludeId === undefined ? null : parseId(excludeId)
  const rows = await db.article.findMany({
    where: {
      ...hasPageIn(locale),
      ...(category && { category }),
      ...(excluded !== null && { id: { not: excluded } }),
    },
    orderBy: newestFirst,
    ...(pageSize ? { skip: ((page ?? 1) - 1) * pageSize, take: pageSize } : { take: limit }),
    select: articleSummarySelect,
  })
  return rows.map((row) => toArticleSummary(row, locale)).filter(isDefined)
}

/** Article cards matching `query` (title), for /tim-kiem. */
export async function searchArticles(query: string, locale: Locale, limit = 8): Promise<ArticleSummary[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.articles)

  const rows = await db.article.findMany({
    where: {
      ...hasPageIn(locale),
      OR: [
        { titleVi: { contains: query, mode: "insensitive" } },
        { titleEn: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: newestFirst,
    take: limit,
    select: articleSummarySelect,
  })
  return rows.map((row) => toArticleSummary(row, locale)).filter(isDefined)
}

/** Total article count in `locale` (category page pagination). */
export async function getArticleCount({
  locale,
  category,
}: {
  locale: Locale
  category?: ArticleSummaryQuery["category"]
}): Promise<number> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.articles)

  return db.article.count({ where: { ...hasPageIn(locale), ...(category && { category }) } })
}

/**
 * Article page, or null (→ notFound()).
 * There is no unique index, so if two rows ever shared a slug the oldest would
 * win; mutations reject duplicates before writing, so that cannot happen.
 */
export async function getArticleBySlug(slug: string, locale: Locale): Promise<ArticleDetail | null> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.articles)

  const row = await db.article.findFirst({ where: pageAt(slug, locale), orderBy: { id: "asc" } })
  return row ? toArticleDetail(row, locale) : null
}

/** Every article URL in a locale: sitemap and generateStaticParams. */
export async function getArticlePaths(locale: Locale): Promise<ArticlePath[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.articles)

  const rows = await db.article.findMany({
    where: hasPageIn(locale),
    orderBy: { id: "asc" },
    select: articlePathSelect,
  })
  return rows.map((row) => toArticlePath(row, locale)).filter(isDefined)
}

/* ---- Admin (not cached, signed-in admin only) ----------------------- */

/** Admin article table: filter by category, search by title, paginate. */
export async function listArticles(filter: ArticleListFilter = {}): Promise<ArticleList> {
  await requireAdmin()
  const { category, search, page, pageSize } = articleListFilterSchema.parse(filter)

  const where: Prisma.ArticleWhereInput = {
    ...(category && { category }),
    ...(search && {
      OR: [
        { titleVi: { contains: search, mode: "insensitive" } },
        { titleEn: { contains: search, mode: "insensitive" } },
      ],
    }),
  }

  const [rows, total] = await db.$transaction([
    db.article.findMany({ where, orderBy: newestFirst, skip: (page - 1) * pageSize, take: pageSize }),
    db.article.count({ where }),
  ])
  return { items: rows.map(toArticle), total, page, pageSize }
}

/** Per-category article counts, for the Admin category tabs. */
export async function getArticleCategoryCounts(): Promise<Record<string, number>> {
  await requireAdmin()
  const rows = await db.article.groupBy({ by: ["category"], _count: true })
  return Object.fromEntries(rows.map((row) => [row.category, row._count]))
}

/** Edit form. `id` comes from the URL; an invalid one is simply "not found". */
export async function getArticleById(id: string): Promise<Article | null> {
  await requireAdmin()
  const articleId = parseId(id)
  if (articleId === null) return null

  const row = await db.article.findUnique({ where: { id: articleId } })
  return row ? toArticle(row) : null
}
