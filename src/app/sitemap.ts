import type { MetadataRoute } from "next"

import { getFooterNav, mainNav, siteConfig } from "@/config/site"
import { getArticlePaths } from "@/features/articles/queries"
import { articleCategorySchema } from "@/features/articles/schema"
import { getProductCategories } from "@/features/products/categories"
import { getProductPaths } from "@/features/products/queries"
import { routing } from "@/i18n/routing"
import { routes } from "@/lib/routes"
import type { Locale } from "@/types/i18n"

/** Default locale (vi) keeps unprefixed URLs; others get `/en`, etc. (matches `routing`). */
function withLocale(path: string, locale: Locale): string {
  return locale === routing.defaultLocale ? path : `/${locale}${path}`
}

/**
 * /sitemap.xml
 * Static routes come from the site config. Products and articles are read
 * live from the database (real `lastModified`), split into multiple sitemaps
 * with `generateSitemaps` once there are > 50k URLs.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const url = (path: string) => new URL(path, siteConfig.url).toString()

  const routesByLocale = await Promise.all(
    routing.locales.map(async (locale) => {
      const footerNav = getFooterNav(locale)
      const productCategories = getProductCategories(locale)
      const [productPaths, articlePaths] = await Promise.all([
        getProductPaths(locale),
        getArticlePaths(locale),
      ])

      const staticRoutes = [...mainNav, ...footerNav.policies].map((item) => ({
        url: url(withLocale(item.href, locale)),
        lastModified: now,
        changeFrequency: item.href === "/" ? ("daily" as const) : ("weekly" as const),
        priority: item.href === "/" ? 1 : 0.8,
      }))

      const categoryRoutes = productCategories.map((category) => ({
        url: url(withLocale(routes.category(category.slug), locale)),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }))

      const newsCategoryRoutes = articleCategorySchema.options.map((category) => ({
        url: url(withLocale(routes.newsCategory(category), locale)),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }))

      const productRoutes = productPaths.map((p) => ({
        url: url(withLocale(routes.product(p.categorySlug, p.slug), locale)),
        lastModified: p.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))

      const articleRoutes = articlePaths.map((p) => ({
        url: url(withLocale(routes.article(p.slug), locale)),
        lastModified: p.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      }))

      return [...staticRoutes, ...categoryRoutes, ...newsCategoryRoutes, ...productRoutes, ...articleRoutes]
    })
  )

  return routesByLocale.flat()
}
