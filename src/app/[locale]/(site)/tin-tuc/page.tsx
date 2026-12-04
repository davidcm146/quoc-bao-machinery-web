import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { JsonLd } from "@/components/seo/json-ld"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { NewsCategoryBadge } from "@/components/shared/news-category-badge"
import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { getArticleCategoryByCode } from "@/features/articles/categories"
import { getArticleSummaries } from "@/features/articles/queries"
import type { ArticleCategory } from "@/features/articles/schema"
import { getTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"

const GROUPS: ArticleCategory[] = ["PRODUCT", "EVENT", "PROJECT"]

export async function generateMetadata() {
  const t = await getTranslations("NewsPage")
  return createMetadata({
    locale: await getTypedLocale(),
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription", { name: siteConfig.name }),
    path: routes.news(),
  })
}

export default async function NewsPage() {
  const t = await getTranslations("NewsPage")
  const tNav = await getTranslations("Nav")
  const locale = await getTypedLocale()
  const dateLocale = locale === "vi" ? "vi-VN" : "en-US"

  const latestBatch = await getArticleSummaries({ locale, limit: 8 })
  const [latest, ...rest] = latestBatch
  const latestSmall = rest.slice(0, 2)
  const otherRecent = rest.slice(2, 7)

  const groups = await Promise.all(
    GROUPS.map(async (category) => ({
      category,
      label: getArticleCategoryByCode(category)?.name[locale] ?? category,
      items: await getArticleSummaries({ locale, category, limit: 3 }),
    }))
  )

  if (!latest) {
    return (
      <>
        <PageHeader
          breadcrumb={[
            { name: tNav("home"), path: "/" },
            { name: tNav("news"), path: routes.news() },
          ]}
          eyebrow={tNav("news")}
          title={tNav("news")}
          description={t("heroDescription", { name: siteConfig.name })}
        />
        <div className="container-page py-16">
          <p className="text-muted-foreground">{t("empty")}</p>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("news"), path: routes.news() },
        ]}
        eyebrow={tNav("news")}
        title={tNav("news")}
        description={t("heroDescription", { name: siteConfig.name })}
      />

      <div className="container-page flex flex-col gap-16 py-16">
        <section aria-label={t("latestAndOthersLabel")} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-5">
            <h2 className="border-b-2 border-primary pb-2.5 text-xl font-bold md:text-2xl">{t("latestTitle")}</h2>
            <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card">
              <ImagePlaceholder
                label={latest.image?.alt ?? t("latestImageLabel")}
                src={latest.image?.url}
                sizes="(min-width: 1024px) 55vw, 100vw"
                priority
                className="aspect-video rounded-none"
              />
              <div className="flex flex-col gap-2 p-5">
                <div className="flex items-center gap-2">
                  <NewsCategoryBadge category={latest.category} />
                  <span className="text-xs text-muted-foreground">
                    {latest.createdAt.toLocaleDateString(dateLocale)}
                  </span>
                </div>
                <h3 className="text-2xl font-bold">
                  <Link
                    href={routes.article(latest.slug)}
                    className="group-hover:text-primary after:absolute after:inset-0"
                  >
                    {latest.title}
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground">{latest.excerpt}</p>
              </div>
            </article>
            <ul className="grid gap-4 sm:grid-cols-2">
              {latestSmall.map((article) => (
                <li key={article.slug}>
                  <article className="group relative flex items-center gap-3">
                    <ImagePlaceholder
                      label={article.image?.alt ?? t("imageLabel")}
                      src={article.image?.url}
                      sizes="80px"
                      className="aspect-square w-20 shrink-0 [&>span]:hidden"
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <NewsCategoryBadge category={article.category} />
                        <span className="text-xs text-muted-foreground">
                          {article.createdAt.toLocaleDateString(dateLocale)}
                        </span>
                      </div>
                      <h3 className="line-clamp-2 text-sm font-bold">
                        <Link
                          href={routes.article(article.slug)}
                          className="group-hover:text-primary after:absolute after:inset-0"
                        >
                          {article.title}
                        </Link>
                      </h3>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          {otherRecent.length > 0 && (
            <div className="flex flex-col gap-4 rounded-xl bg-surface p-5">
              <h2 className="border-b-2 border-primary pb-2.5 text-xl font-bold md:text-2xl">{t("otherTitle")}</h2>
              <ol className="flex flex-col divide-y">
                {otherRecent.map((article, index) => (
                  <li key={article.slug} className="group relative flex items-center gap-3 py-3.5">
                    <span className="w-6 shrink-0 text-xl font-extrabold text-primary">{index + 1}</span>
                    <ImagePlaceholder
                      label={article.image?.alt ?? t("imageLabel")}
                      src={article.image?.url}
                      sizes="96px"
                      className="h-17 w-24 shrink-0 rounded-md [&>span]:hidden"
                    />
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <NewsCategoryBadge category={article.category} />
                        <span className="text-xs text-muted-foreground">
                          {article.createdAt.toLocaleDateString(dateLocale)}
                        </span>
                      </div>
                      <h3 className="text-sm leading-snug font-bold">
                        <Link
                          href={routes.article(article.slug)}
                          className="border-b-2 border-gold pb-0.5 group-hover:text-primary after:absolute after:inset-0"
                        >
                          {article.title}
                        </Link>
                      </h3>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {groups.map(({ category, label, items }) => {
          if (items.length === 0) return null
          return (
            <section key={category} aria-labelledby={`group-${category}`} className="flex flex-col gap-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5">
                <h2 id={`group-${category}`} className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
                  <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
                  {label}
                </h2>
                <Link
                  href={routes.newsCategory(category)}
                  className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  {t("viewAll")}
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="flex flex-col divide-y">
                {items.map((article) => (
                  <li key={article.slug} className="group relative flex items-center gap-3.5 py-3.5">
                    <ImagePlaceholder
                      label={article.image?.alt ?? t("imageLabel")}
                      src={article.image?.url}
                      sizes="112px"
                      className="h-20 w-28 shrink-0 rounded-md [&>span]:hidden"
                    />
                    <div className="flex flex-col gap-1.5">
                      <NewsCategoryBadge category={article.category} />
                      <h3 className="line-clamp-2 text-base font-bold">
                        <Link
                          href={routes.article(article.slug)}
                          className="group-hover:text-primary after:absolute after:inset-0"
                        >
                          {article.title}
                        </Link>
                      </h3>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <JsonLd
        data={itemListJsonLd(latestBatch.map((a) => ({ name: a.title, path: routes.article(a.slug) })))}
      />
    </>
  )
}
