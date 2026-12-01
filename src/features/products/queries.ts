import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import type { Prisma } from "@/generated/prisma/client"
import { requireAdmin } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { db } from "@/lib/db"
import { slugify } from "@/lib/slugify"
import { parseId } from "@/types/common"
import type { Locale } from "@/types/i18n"

import {
  productListItemSelect,
  productPathSelect,
  productSummarySelect,
  toProduct,
  toProductDetail,
  toProductListItem,
  toProductPath,
  toProductSummary,
} from "./mappers"
import {
  productListFilterSchema,
  type Product,
  type ProductDetail,
  type ProductList,
  type ProductListFilter,
  type ProductPath,
  type ProductSummary,
  type ProductSummaryQuery,
} from "./schema"

/*
 * Reads for products (Data Access Layer).
 *
 * Public reads: cached with "use cache", tagged `products`. Every product write
 * calls updateTag(cacheTags.products), so pages refresh right after an Admin
 * edit; products only change through Admin, hence cacheLife("max"). `locale` is
 * always required so an English page can never get Vietnamese data by accident.
 *
 * Admin reads: not cached (Admin must always see the latest data), and each one
 * calls requireAdmin() itself.
 */

const isDefined = <T>(value: T | null): value is T => value !== null

/** Products that have a page in `locale` (English needs name_en and slug_en). */
function hasPageIn(locale: Locale): Prisma.ProductWhereInput {
  return locale === "vi" ? {} : { nameEn: { not: null }, slugEn: { not: null } }
}

/** The product page at `slug` in `locale` (uses the slug_vi / slug_en index). */
function pageAt(slug: string, locale: Locale): Prisma.ProductWhereInput {
  return { ...hasPageIn(locale), ...(locale === "vi" ? { slugVi: slug } : { slugEn: slug }) }
}

/** Newest first: ids are auto-increment, so id order is creation order (and uses the primary key). */
const newestFirst = { id: "desc" } as const

/* ---- Public (cached) ---------------------------------------------- */

/**
 * Product cards, newest first.
 * - Category page: `{ locale, category }`
 * - Homepage: `{ locale, limit: 8 }`
 * - Related products: `{ locale, category, limit: 4, excludeId: product.id }`
 */
export async function getProductSummaries({
  locale,
  category,
  limit,
  excludeId,
}: ProductSummaryQuery): Promise<ProductSummary[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const excluded = excludeId === undefined ? null : parseId(excludeId)
  const rows = await db.product.findMany({
    where: {
      ...hasPageIn(locale),
      ...(category && { category }),
      ...(excluded !== null && { id: { not: excluded } }),
    },
    orderBy: newestFirst,
    take: limit,
    select: productSummarySelect,
  })
  return rows.map((row) => toProductSummary(row, locale)).filter(isDefined)
}

/**
 * Product page, or null (→ notFound()).
 * There is no unique index, so if two rows ever shared a slug the oldest would
 * win; mutations reject duplicates before writing, so that cannot happen.
 */
export async function getProductBySlug(slug: string, locale: Locale): Promise<ProductDetail | null> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const row = await db.product.findFirst({ where: pageAt(slug, locale), orderBy: { id: "asc" } })
  return row ? toProductDetail(row, locale) : null
}

/** Every product URL in a locale: sitemap and generateStaticParams. */
export async function getProductPaths(locale: Locale): Promise<ProductPath[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const rows = await db.product.findMany({
    where: hasPageIn(locale),
    orderBy: { id: "asc" },
    select: productPathSelect,
  })
  return rows.map((row) => toProductPath(row, locale)).filter(isDefined)
}

/* ---- Admin (not cached, signed-in admin only) ---------------------- */

/** Admin product table: filter by category, search by name, paginate. */
export async function listProducts(filter: ProductListFilter = {}): Promise<ProductList> {
  await requireAdmin()
  const { category, search, page, pageSize } = productListFilterSchema.parse(filter)

  // "may ep" should find "Máy ép…": also match slug_vi, which has no diacritics.
  const searchSlug = search ? slugify(search) : ""
  const where: Prisma.ProductWhereInput = {
    ...(category && { category }),
    ...(search && {
      OR: [
        { nameVi: { contains: search, mode: "insensitive" } },
        { nameEn: { contains: search, mode: "insensitive" } },
        ...(searchSlug ? [{ slugVi: { contains: searchSlug } }] : []),
      ],
    }),
  }

  const [rows, total] = await db.$transaction([
    db.product.findMany({
      where,
      orderBy: newestFirst,
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: productListItemSelect,
    }),
    db.product.count({ where }),
  ])
  return { items: rows.map(toProductListItem), total, page, pageSize }
}

/** Edit form. `id` comes from the URL; an invalid one is simply "not found". */
export async function getProductById(id: string): Promise<Product | null> {
  await requireAdmin()
  const productId = parseId(id)
  if (productId === null) return null

  const row = await db.product.findUnique({ where: { id: productId } })
  return row ? toProduct(row) : null
}
