import { NextRequest } from "next/server"

import {
  getProductCategoryByCode,
  getProductCategoryBySlug,
} from "@/features/products/categories"
import { getProductBySlug } from "@/features/products/queries"
import { getArticleBySlug } from "@/features/articles/queries"
import { routes } from "@/lib/routes"
import { locales, type Locale } from "@/types/i18n"

/**
 * GET /api/locale-alternate?path=<locale-stripped pathname>&from=vi&to=en
 *
 * Product, category and article URLs carry a per-locale slug (see
 * `_slug_vi` / `_slug_en`), so switching locale can't just swap the
 * `/en` prefix and keep the same path segments — the slug needs translating
 * too, and when the page has no translation the visitor needs somewhere
 * (`fallback`) to land instead of a 404.
 *
 * `path` is a string, not one of this page's typed routes, because the
 * entity it names only resolves at request time (it comes from the database).
 *
 * Response: `{ path: string | null }`.
 *   - `path` set: the exact equivalent page in `to`.
 *   - `path: null`, no `fallback`: `path` didn't match a translated-slug
 *     pattern (e.g. a fixed page like /gioi-thieu) — same path works in both
 *     locales as-is.
 *   - `path: null`, `fallback` set: the entity has no page in `to` — land on
 *     the nearest listing page instead.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const path = searchParams.get("path")
  const from = searchParams.get("from")
  const to = searchParams.get("to")

  if (!path || !isLocale(from) || !isLocale(to)) {
    return Response.json({ path: null })
  }

  const productMatch = path.match(/^\/san-pham\/([^/]+)\/([^/]+)$/)
  if (productMatch) {
    const [, categorySlug, productSlug] = productMatch
    const category = getProductCategoryBySlug(categorySlug, from)
    const product = category ? await getProductBySlug(productSlug, from) : null
    if (!category || !product) return Response.json({ path: null })

    const categoryAlt = getProductCategoryByCode(product.category)
    const productAltSlug = product.slugs[to]
    if (categoryAlt && productAltSlug) {
      return Response.json({ path: routes.product(categoryAlt.slug[to], productAltSlug) })
    }
    return Response.json({ path: null, fallback: categoryAlt ? routes.category(categoryAlt.slug[to]) : "/" })
  }

  const categoryMatch = path.match(/^\/san-pham\/([^/]+)$/)
  if (categoryMatch) {
    const category = getProductCategoryBySlug(categoryMatch[1], from)
    const categoryAlt = category && getProductCategoryByCode(category.code)
    if (!categoryAlt) return Response.json({ path: null })
    return Response.json({ path: routes.category(categoryAlt.slug[to]) })
  }

  const articleMatch = path.match(/^\/tin-tuc\/(?!chuyen-muc\/)([^/]+)$/)
  if (articleMatch) {
    const article = await getArticleBySlug(articleMatch[1], from)
    if (!article) return Response.json({ path: null })

    const articleAltSlug = article.slugs[to]
    if (articleAltSlug) return Response.json({ path: routes.article(articleAltSlug) })
    return Response.json({ path: null, fallback: routes.news() })
  }

  return Response.json({ path: null })
}

function isLocale(value: string | null): value is Locale {
  return locales.includes(value as Locale)
}
