import type { MetadataRoute } from "next"

import { footerNav, mainNav, productCategories, siteConfig } from "@/config/site"
import { articleCategorySchema } from "@/features/articles/schema"
import { mockArticles } from "@/features/articles/mock-data"
import { routes } from "@/lib/routes"

/**
 * /sitemap.xml
 * Static routes come from the site config. When the data layer exists, append
 * products, rental machines, articles and projects here (with real `lastModified`),
 * or split into multiple sitemaps with `generateSitemaps` once there are > 50k URLs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const url = (path: string) => new URL(path, siteConfig.url).toString()

  const staticRoutes = [...mainNav, ...footerNav.policies].map((item) => ({
    url: url(item.href),
    lastModified: now,
    changeFrequency: item.href === "/" ? ("daily" as const) : ("weekly" as const),
    priority: item.href === "/" ? 1 : 0.8,
  }))

  const categoryRoutes = productCategories.map((category) => ({
    url: url(routes.category(category.slug)),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }))

  const newsCategoryRoutes = articleCategorySchema.options.map((category) => ({
    url: url(routes.newsCategory(category)),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  const articleRoutes = mockArticles.map((article) => ({
    url: url(routes.article(article.slug)),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }))

  return [...staticRoutes, ...categoryRoutes, ...newsCategoryRoutes, ...articleRoutes]
}
