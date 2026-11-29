import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import type { Prisma } from "@/generated/prisma/client"
import { requireAdmin } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { db } from "@/lib/db"
import type { Locale } from "@/types/i18n"

import type { ProductCategoryCode } from "./categories"
import {
  productPathSelect,
  productSummarySelect,
  toProduct,
  toProductDetail,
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
} from "./schema"

/*
 * Reads for products (Data Access Layer).
 *
 * Public reads are cached with "use cache" and tagged `products`; every product
 * write calls updateTag(cacheTags.products), so pages refresh right after an
 * Admin edit. Products only change through Admin, hence cacheLife("max").
 *
 * Admin reads are not cached (Admin must always see the latest data) and require
 * a signed-in admin.
 */

const isDefined = <T>(value: T | null): value is T => value !== null

/** Only products that have a page in this locale (English needs name_en and slug_en). */
function hasPageIn(locale: Locale): Prisma.ProductWhereInput {
  return locale === "vi" ? {} : { nameEn: { not: null }, slugEn: { not: null } }
}

/* ---- Public (cached) ---------------------------------------------- */

/** Category page: newest first. */
export async function getProductsByCategory(
  category: ProductCategoryCode,
  locale: Locale = "vi"
): Promise<ProductSummary[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const rows = await db.product.findMany({
    where: { category, ...hasPageIn(locale) },
    orderBy: { id: "desc" },
    select: productSummarySelect,
  })
  return rows.map((row) => toProductSummary(row, locale)).filter(isDefined)
}

/** Homepage and "related products": newest first, optionally within one category. */
export async function getLatestProducts(
  limit: number,
  locale: Locale = "vi",
  category?: ProductCategoryCode
): Promise<ProductSummary[]> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const rows = await db.product.findMany({
    where: { ...(category && { category }), ...hasPageIn(locale) },
    orderBy: { id: "desc" },
    take: limit,
    select: productSummarySelect,
  })
  return rows.map((row) => toProductSummary(row, locale)).filter(isDefined)
}

/**
 * Product page: looks up the slug in the locale's column (indexed).
 * There is no unique index, so if two rows ever share a slug the oldest wins;
 * mutations reject duplicates before writing.
 */
export async function getProductBySlug(slug: string, locale: Locale = "vi"): Promise<ProductDetail | null> {
  "use cache"
  cacheLife("max")
  cacheTag(cacheTags.products)

  const row = await db.product.findFirst({
    where: locale === "vi" ? { slugVi: slug } : { slugEn: slug, nameEn: { not: null } },
    orderBy: { id: "asc" },
  })
  return row ? toProductDetail(row, locale) : null
}

/** Every product URL in a locale: sitemap and generateStaticParams. */
export async function getProductPaths(locale: Locale = "vi"): Promise<ProductPath[]> {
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

export async function listProducts(filter: ProductListFilter = {}): Promise<ProductList> {
  await requireAdmin()
  const { category, search, page, pageSize } = productListFilterSchema.parse(filter)

  const where: Prisma.ProductWhereInput = {
    ...(category && { category }),
    ...(search && {
      OR: [
        { nameVi: { contains: search, mode: "insensitive" } },
        { nameEn: { contains: search, mode: "insensitive" } },
      ],
    }),
  }

  const [rows, total] = await db.$transaction([
    db.product.findMany({ where, orderBy: { id: "desc" }, skip: (page - 1) * pageSize, take: pageSize }),
    db.product.count({ where }),
  ])
  return { items: rows.map(toProduct), total, page, pageSize }
}

/** Edit form. `id` comes from the URL, so it is validated before BigInt(). */
export async function getProductById(id: string): Promise<Product | null> {
  await requireAdmin()
  if (!/^\d+$/.test(id)) return null

  const row = await db.product.findUnique({ where: { id: BigInt(id) } })
  return row ? toProduct(row) : null
}
