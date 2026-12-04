import type { MetadataRoute } from "next"

import { getFooterNav, mainNav, siteConfig } from "@/config/site"
import { getArticlePaths } from "@/features/articles/queries"
import { articleCategorySchema } from "@/features/articles/schema"
import { productCategoryCodes } from "@/features/products/categories"
import { getProductPaths } from "@/features/products/queries"
import { routing } from "@/i18n/routing"
import { routes } from "@/lib/routes"
import { categoryPaths, languageAlternates, localizedPath, type LocalePaths } from "@/lib/seo"
import type { Locale } from "@/types/i18n"

/**
 * /sitemap.xml
 * Static routes come from the site config. Products and articles are read
 * live from the database (real `lastModified`), split into multiple sitemaps
 * with `generateSitemaps` once there are > 50k URLs.
 *
 * Every URL also lists the same page in the other locale (`alternates`), the
 * sitemap form of hreflang, so Google treats /en pages as translations.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const url = (path: string) => new URL(path, siteConfig.url).toString()
  const sameEverywhere = (path: string): LocalePaths =>
    Object.fromEntries(routing.locales.map((locale) => [locale, path]))

  /** One entry for `locale`, with links to the page in every locale it exists in. */
  const entry = (
    paths: LocalePaths,
    locale: Locale,
    fields: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">
  ): MetadataRoute.Sitemap[number] => ({
    url: url(localizedPath(paths[locale]!, locale)),
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languageAlternates(paths)).map(([language, path]) => [language, url(path)])
      ),
    },
    ...fields,
  })

  const routesByLocale = await Promise.all(
    routing.locales.map(async (locale) => {
      const footerNav = getFooterNav(locale)
      const [productPaths, articlePaths] = await Promise.all([
        getProductPaths(locale),
        getArticlePaths(locale),
      ])

      const staticRoutes = [...mainNav, ...footerNav.policies].map((item) =>
        entry(sameEverywhere(item.href), locale, {
          lastModified: now,
          changeFrequency: item.href === "/" ? "daily" : "weekly",
          priority: item.href === "/" ? 1 : 0.8,
        })
      )

      const categoryRoutes = productCategoryCodes.map((code) =>
        entry(categoryPaths(code), locale, { lastModified: now, changeFrequency: "weekly", priority: 0.9 })
      )

      const newsCategoryRoutes = articleCategorySchema.options.map((category) =>
        entry(sameEverywhere(routes.newsCategory(category)), locale, {
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.6,
        })
      )

      const productRoutes = productPaths.map((p) =>
        entry(p.paths, locale, { lastModified: p.updatedAt, changeFrequency: "weekly", priority: 0.8 })
      )

      const articleRoutes = articlePaths.map((p) =>
        entry(p.paths, locale, { lastModified: p.updatedAt, changeFrequency: "monthly", priority: 0.5 })
      )

      return [...staticRoutes, ...categoryRoutes, ...newsCategoryRoutes, ...productRoutes, ...articleRoutes]
    })
  )

  return routesByLocale.flat()
}
