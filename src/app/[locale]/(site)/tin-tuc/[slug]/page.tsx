import { notFound } from "next/navigation"
import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd } from "@/components/seo/json-ld"
import { FaqList } from "@/components/shared/faq-list"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { NewsCategoryBadge } from "@/components/shared/news-category-badge"
import { siteConfig } from "@/config/site"
import { getArticleCategoryByCode } from "@/features/articles/categories"
import { getArticleBySlug, getArticlePaths, getArticleSummaries } from "@/features/articles/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { routing } from "@/i18n/routing"
import { routes } from "@/lib/routes"
import { articleJsonLd, articlePaths, createMetadata, faqJsonLd } from "@/lib/seo"

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its article, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export async function generateStaticParams() {
  const paths = await Promise.all(routing.locales.map((locale) => getArticlePaths(locale)))
  const params = routing.locales.flatMap((locale, i) => paths[i].map((p) => ({ locale, slug: p.slug })))
  // Cache Components needs at least one entry; with an empty database (first
  // deploy) a placeholder is used, which the page answers with notFound().
  return params.length > 0 ? params : [{ locale: routing.defaultLocale, slug: "_" }]
}

export async function generateMetadata({ params }: PageProps<"/[locale]/tin-tuc/[slug]">) {
  const { slug } = await params
  const locale = await getTypedLocale()
  const article = await getArticleBySlug(slug, locale)
  if (!article) return {}

  return createMetadata({
    locale,
    title: article.title,
    description: article.excerpt ?? undefined,
    path: routes.article(slug),
    paths: articlePaths(article.slugs),
    type: "article",
    images: article.images.length > 0 ? article.images.map((image) => ({ url: image.url, alt: image.alt })) : undefined,
  })
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/tin-tuc/[slug]">) {
  const { slug } = await params
  const locale = await getTypedLocale()
  const article = await getArticleBySlug(slug, locale)
  if (!article) notFound()

  const t = await getTranslations("ArticlePage")
  const tNav = await getTranslations("Nav")
  const dateLocale = locale === "vi" ? "vi-VN" : "en-US"
  const categoryLabel = getArticleCategoryByCode(article.category)?.name[locale] ?? article.category
  const path = routes.article(slug)
  const coverImage = article.images[0] ?? null

  const otherArticles = await getArticleSummaries({ locale, limit: 5, excludeId: article.id })

  return (
    <>
      <Breadcrumbs
        items={[
          { name: tNav("home"), path: "/" },
          { name: tNav("news"), path: routes.news() },
          { name: categoryLabel, path: routes.newsCategory(article.category) },
          { name: article.title, path },
        ]}
      />

      <div className="container-page grid grid-cols-1 gap-8 pb-16 lg:grid-cols-[1.9fr_1fr] lg:items-start">
        <article className="flex min-w-0 flex-col gap-4.5 text-base leading-relaxed text-foreground/80">
          <NewsCategoryBadge category={article.category} />
          {/* One H1 per page, containing the article's primary keyword */}
          <h1 className="text-2xl leading-tight font-bold text-foreground md:text-3xl">{article.title}</h1>
          <p className="border-b pb-3.5 text-sm text-muted-foreground">
            {t("publishedLabel")} {article.createdAt.toLocaleDateString(dateLocale)}
            {article.updatedAt.getTime() !== article.createdAt.getTime() && (
              <> · {t("updatedLabel")} {article.updatedAt.toLocaleDateString(dateLocale)}</>
            )}
          </p>
          {article.excerpt && <p className="font-bold text-brand-dark">{article.excerpt}</p>}

          {coverImage && (
            <ImagePlaceholder
              label={coverImage.alt}
              src={coverImage.url}
              sizes="(min-width: 1024px) 65vw, 100vw"
              priority
              className="h-72 w-full md:h-96"
            />
          )}

          {/* Admin-authored HTML from the rich-text editor; images/videos/product embeds live inside it. */}
          <div
            className="flex flex-col gap-3 [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-3 [&_blockquote]:italic [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-foreground [&_iframe]:aspect-video [&_iframe]:w-full [&_iframe]:rounded-lg [&_img]:max-w-full [&_img]:rounded-lg [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-surface [&_th]:p-2 [&_ul]:list-disc [&_ul]:pl-5 [&_video]:max-h-[70vh] [&_video]:w-full [&_video]:rounded-lg [&_video]:bg-black"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.faqs.length > 0 && (
            <div className="flex flex-col gap-1 border-t pt-4">
              <h2 className="mb-2 text-xl font-bold text-foreground md:text-2xl">{t("faqTitle")}</h2>
              <FaqList items={article.faqs} />
            </div>
          )}
        </article>

        {otherArticles.length > 0 && (
          <aside className="flex flex-col gap-3 rounded-lg border p-4.5">
            <h2 className="flex items-center gap-2.5 text-base font-bold text-brand-dark">
              <span aria-hidden className="h-5 w-1 rounded-full bg-primary" />
              {t("otherArticlesTitle")}
            </h2>
            <ol className="flex flex-col divide-y">
              {otherArticles.map((item, index) => (
                <li key={item.slug} className="flex gap-3 py-2.5">
                  <span className="w-5 shrink-0 text-lg font-extrabold text-primary">{index + 1}</span>
                  <Link
                    href={routes.article(item.slug)}
                    className="text-sm leading-snug font-semibold no-underline hover:text-primary"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>

      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description: article.excerpt ?? "",
            path,
            authorName: siteConfig.name,
            publishedAt: article.createdAt,
          }),
          ...(article.faqs.length > 0 ? [faqJsonLd(article.faqs)] : []),
        ]}
      />
    </>
  )
}
