import type { Metadata } from "next"
import type {
  Article,
  BreadcrumbList,
  FAQPage,
  ItemList,
  LocalBusiness,
  Product,
  Service,
  WebSite,
  WithContext,
} from "schema-dts"

import { siteConfig } from "@/config/site"
import { getProductCategoryByCode } from "@/features/products/categories"
import { routing } from "@/i18n/routing"
import { routes } from "@/lib/routes"
import type { FaqItem } from "@/types/common"
import type { Locale } from "@/types/i18n"
import type { PageLink } from "@/types/seo"

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString()
}

/** Path of the same page in each locale it exists in (without the `/en` prefix). */
export type LocalePaths = Partial<Record<Locale, string>>

/** `/san-pham` → `/en/san-pham` for English; Vietnamese (default) keeps no prefix. */
export function localizedPath(path: string, locale: Locale): string {
  if (locale === routing.defaultLocale) return path
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}

/**
 * hreflang links: one per locale the page exists in, plus `x-default` (the
 * Vietnamese page) for visitors whose language matches neither. Tells Google the
 * /en page is the English version of the same page, not a duplicate.
 */
export function languageAlternates(paths: LocalePaths): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const locale of routing.locales) {
    const path = paths[locale]
    if (path) languages[locale] = localizedPath(path, locale)
  }
  const fallback = paths[routing.defaultLocale]
  if (fallback) languages["x-default"] = localizedPath(fallback, routing.defaultLocale)
  return languages
}

/** A product category page in each locale (each has its own slug). */
export function categoryPaths(code: string): LocalePaths {
  const category = getProductCategoryByCode(code)
  if (!category) return {}
  return Object.fromEntries(routing.locales.map((l) => [l, routes.category(category.slug[l])]))
}

/** A product page in each locale it is translated into (`slugs.en` is null when not). */
export function productPaths(categoryCode: string, slugs: Record<Locale, string | null>): LocalePaths {
  const category = getProductCategoryByCode(categoryCode)
  if (!category) return {}
  const paths: LocalePaths = {}
  for (const locale of routing.locales) {
    const slug = slugs[locale]
    if (slug) paths[locale] = routes.product(category.slug[locale], slug)
  }
  return paths
}

/** An article page in each locale it is translated into. */
export function articlePaths(slugs: Record<Locale, string | null>): LocalePaths {
  const paths: LocalePaths = {}
  for (const locale of routing.locales) {
    const slug = slugs[locale]
    if (slug) paths[locale] = routes.article(slug)
  }
  return paths
}

const openGraphLocale: Record<Locale, string> = { vi: "vi_VN", en: "en_US" }

type PageMetadataInput = {
  /** Locale of the page being rendered. */
  locale: Locale
  title?: string
  description?: string
  /** This page's path, without the locale prefix. Omit for pages that should have no canonical (404). */
  path?: string
  /**
   * The page's path in every locale, when slugs differ per locale (products,
   * articles, categories). Defaults to `path` in every locale (fixed pages).
   */
  paths?: LocalePaths
  images?: { url: string; alt?: string; width?: number; height?: number }[]
  type?: "website" | "article"
  noIndex?: boolean
}

export function createMetadata({
  locale,
  title,
  description = siteConfig.description,
  path,
  paths,
  images,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const socialTitle = title ?? `${siteConfig.name} – ${siteConfig.tagline}`
  const url = path ? localizedPath(path, locale) : undefined
  const alternatePaths = paths ?? (path ? Object.fromEntries(routing.locales.map((l) => [l, path])) : {})

  return {
    // Omit the key entirely when not set, otherwise it overrides the layout default title.
    ...(title && { title }),
    description,
    ...(url && { alternates: { canonical: url, languages: languageAlternates(alternatePaths) } }),
    openGraph: {
      type,
      ...(url && { url }),
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: openGraphLocale[locale],
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(images && { images: images.map((i) => i.url) }),
    },
    ...(noIndex && { robots: { index: false, follow: true } }),
  }
}

export function organizationJsonLd(): WithContext<LocalBusiness> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    telephone: siteConfig.contact.hotlineHref.replace("tel:", ""),
    email: siteConfig.contact.email,
    taxID: siteConfig.contact.taxId,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressCountry: "VN",
    },
    areaServed: { "@type": "Country", name: "Vietnam" },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  }
}

export function websiteJsonLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { "@id": absoluteUrl("/#organization") },
    // Enables the Google sitelinks search box; /tim-kiem?q= is the search route.
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/tim-kiem?q={search_term_string}"),
      },
      // schema-dts doesn't model the "query-input" shorthand
      ...({ "query-input": "required name=search_term_string" } as object),
    },
  }
}

export function breadcrumbJsonLd(items: PageLink[]): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

/**
 * FAQPage schema. Only use it when the Q&A is visible on the page.
 * Google shows FAQ rich results mainly for authoritative gov/health sites now,
 * but the markup still helps search engines and AI answers understand the page.
 */
export function faqJsonLd(faqs: FaqItem[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

/** ItemList schema for listing pages (category, rental list, article list). */
export function itemListJsonLd(items: PageLink[]): WithContext<ItemList> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

/**
 * Product schema for product detail pages. Prices are never fixed on this
 * site ("Liên hệ"), so `offers` is omitted entirely rather than guessing one.
 */
export function productJsonLd({
  name,
  description,
  path,
  images,
  sku,
}: {
  name: string
  description: string
  path: string
  images: string[]
  sku?: string
}): WithContext<Product> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: absoluteUrl(path),
    image: images.map((src) => absoluteUrl(src)),
    ...(sku && { sku }),
    brand: { "@type": "Brand", name: siteConfig.name },
  }
}

/** Service schema for the rental page (tech-spec §5). */
export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string
  description: string
  path: string
}): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: "Vietnam" },
  }
}

/** Article schema for knowledge-base posts. */
export function articleJsonLd({
  title,
  description,
  path,
  authorName,
  publishedAt,
  updatedAt,
  image,
}: {
  title: string
  description: string
  path: string
  authorName: string
  publishedAt: Date | null
  updatedAt?: Date
  image?: string
}): WithContext<Article> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    ...(image && { image: absoluteUrl(image) }),
    author: { "@type": "Organization", name: authorName },
    publisher: { "@id": absoluteUrl("/#organization") },
    ...(publishedAt && { datePublished: publishedAt.toISOString() }),
    ...(updatedAt && { dateModified: updatedAt.toISOString() }),
  }
}
