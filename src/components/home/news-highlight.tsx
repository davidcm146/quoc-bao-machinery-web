import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { ArticleCard } from "@/components/shared/article-card"
import { getArticleSummaries } from "@/features/articles/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

export async function NewsHighlight() {
  const t = await getTranslations("NewsHighlight")
  const tCommon = await getTranslations("Common")
  const locale = await getTypedLocale()
  const articles = await getArticleSummaries({ locale, limit: 3 })

  if (articles.length === 0) return null

  return (
    <section aria-labelledby="news-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-6">
        <div
          data-reveal
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("eyebrow")}
            </span>
            <h2 id="news-title" className="text-2xl font-bold md:text-[2rem]">
              {t("title")}
            </h2>
          </div>
          <Link
            href={routes.news()}
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="-mx-4 no-scrollbar flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {articles.map((article, index) => (
            <li
              key={article.slug}
              data-reveal
              style={revealDelay(index, 120)}
              className="w-72 shrink-0 sm:w-auto"
            >
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
