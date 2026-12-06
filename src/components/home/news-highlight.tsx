import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { ArticleCard } from "@/components/shared/article-card"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { getArticleSummaries } from "@/features/articles/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"

const SMALL_CARD_COUNT = 3

export async function NewsHighlight() {
  const t = await getTranslations("NewsHighlight")
  const tCommon = await getTranslations("Common")
  const locale = await getTypedLocale()
  const articles = await getArticleSummaries({ locale, limit: 1 + SMALL_CARD_COUNT })

  if (articles.length === 0) return null
  const [featured, ...rest] = articles

  return (
    <section aria-labelledby="news-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-9">
        <h2
          id="news-title"
          data-reveal
          suppressHydrationWarning
          className="text-center text-2xl font-extrabold tracking-tight text-primary uppercase md:text-[2rem]"
        >
          {t("title")}
        </h2>

        <div className="grid gap-7 lg:grid-cols-2">
          <div data-reveal suppressHydrationWarning>
            <ArticleCard article={featured} />
          </div>
          <div className="flex flex-col gap-5">
            {rest.map((article) => (
              <article
                key={article.slug}
                data-reveal
                suppressHydrationWarning
                className="group relative flex gap-5 rounded-xl border bg-card p-3 shadow-[0_6px_22px_rgba(0,50,97,.08)]"
              >
                <ImagePlaceholder
                  label={article.image?.alt || tCommon("articleImageLabel")}
                  src={article.image?.url}
                  sizes="170px"
                  className="h-30 w-42 shrink-0 rounded-lg"
                />
                <div className="flex min-w-0 flex-col gap-2 py-1">
                  <h3 className="line-clamp-2 text-base leading-snug font-bold">
                    <Link
                      href={routes.article(article.slug)}
                      className="group-hover:text-primary after:absolute after:inset-0"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <span aria-hidden className="h-0.5 w-10 rounded-full bg-primary" />
                  <p className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <Link
          href={routes.news()}
          className="flex items-center justify-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {tCommon("viewAll")}
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
