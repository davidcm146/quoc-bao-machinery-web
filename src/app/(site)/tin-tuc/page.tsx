import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { JsonLd } from "@/components/seo/json-ld"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { NewsCategoryBadge } from "@/components/shared/news-category-badge"
import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { ARTICLE_CATEGORY_LABEL, type ArticleCategory } from "@/features/articles/schema"
import { mockArticles } from "@/features/articles/mock-data"
import { routes } from "@/lib/routes"
import { createMetadata, itemListJsonLd } from "@/lib/seo"

const GROUPS: ArticleCategory[] = ["tin-san-pham", "tin-su-kien", "tin-du-an"]
const [latest, ...rest] = mockArticles
const latestSmall = rest.slice(0, 2)
const hotArticles = [...mockArticles]
  .filter((a) => a.isHot)
  .sort((a, b) => b.views - a.views)
  .slice(0, 5)

export const metadata = createMetadata({
  title: `Tin tức - ${siteConfig.name}`,
  description: "Tin sản phẩm, sự kiện và dự án đã thực hiện của " + siteConfig.name + ".",
  path: routes.news(),
})

export default function NewsPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Tin tức", path: routes.news() },
        ]}
        eyebrow="Tin tức"
        title="Tin tức"
        description={`Tin sản phẩm, sự kiện và dự án đã thực hiện của ${siteConfig.name}.`}
      />

      <div className="container-page flex flex-col gap-16 py-16">
        <section aria-label="Tin mới nhất và tin hot" className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-5">
            <h2 className="border-b-2 border-primary pb-2.5 text-xl font-bold md:text-2xl">Tin mới nhất</h2>
            {latest && (
              <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card">
                <ImagePlaceholder label="Ảnh tin mới nhất" className="aspect-video rounded-none" />
                <div className="flex flex-col gap-2 p-5">
                  <div className="flex items-center gap-2">
                    <NewsCategoryBadge category={latest.category} />
                    <span className="text-xs text-muted-foreground">[Ngày đăng]</span>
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
            )}
            <ul className="grid gap-4 sm:grid-cols-2">
              {latestSmall.map((article) => (
                <li key={article.slug}>
                  <article className="group relative flex items-center gap-3">
                    <ImagePlaceholder label="Ảnh" className="aspect-square w-20 shrink-0 [&>span]:hidden" />
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <NewsCategoryBadge category={article.category} />
                        <span className="text-xs text-muted-foreground">[Ngày đăng]</span>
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

          <div className="flex flex-col gap-4 rounded-xl bg-surface p-5">
            <h2 className="border-b-2 border-hot pb-2.5 text-xl font-bold md:text-2xl">Tin hot</h2>
            <ol className="flex flex-col divide-y">
              {hotArticles.map((article, index) => (
                <li key={article.slug} className="group relative flex items-center gap-3 py-3.5">
                  <span className="w-6 shrink-0 text-xl font-extrabold text-hot">{index + 1}</span>
                  <ImagePlaceholder
                    label="Ảnh"
                    className="h-17 w-24 shrink-0 rounded-md [&>span]:hidden"
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <NewsCategoryBadge category={article.category} />
                      <span className="text-xs text-muted-foreground">[Ngày đăng]</span>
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
        </section>

        {GROUPS.map((category) => {
          const items = mockArticles.filter((a) => a.category === category).slice(0, 3)
          if (items.length === 0) return null
          return (
            <section key={category} aria-labelledby={`group-${category}`} className="flex flex-col gap-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5">
                <h2 id={`group-${category}`} className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
                  <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
                  {ARTICLE_CATEGORY_LABEL[category]}
                </h2>
                <Link
                  href={routes.newsCategory(category)}
                  className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Xem tất cả
                  <ArrowRightIcon className="size-4" aria-hidden />
                </Link>
              </div>
              <ul className="flex flex-col divide-y">
                {items.map((article) => (
                  <li key={article.slug} className="group relative flex items-center gap-3.5 py-3.5">
                    <ImagePlaceholder
                      label="Ảnh"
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
        data={itemListJsonLd(mockArticles.map((a) => ({ name: a.title, path: routes.article(a.slug) })))}
      />
    </>
  )
}
