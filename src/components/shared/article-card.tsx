import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { NewsCategoryBadge } from "@/components/shared/news-category-badge"
import type { ArticleSummary } from "@/features/articles/schema"
import { useTypedLocale } from "@/i18n/get-locale"
import { routes } from "@/lib/routes"

/** design-spec §4 "NewsCard". */
export function ArticleCard({ article }: { article: ArticleSummary }) {
  const t = useTranslations("Common")
  const locale = useTypedLocale()

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-input bg-card">
      <ImagePlaceholder
        label={article.image?.alt || t("articleImageLabel")}
        src={article.image?.url}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-video rounded-none"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2">
          <NewsCategoryBadge category={article.category} />
          <span className="text-xs text-muted-foreground">
            {article.createdAt.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US")}
          </span>
        </div>
        <h3 className="line-clamp-2 text-lg font-bold">
          <Link
            href={routes.article(article.slug)}
            className="group-hover:text-primary after:absolute after:inset-0"
          >
            {article.title}
          </Link>
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">{article.excerpt}</p>
        <span className="flex items-center gap-1 text-sm font-semibold text-primary">
          {t("readMore")}
          <ArrowRightIcon className="size-4" aria-hidden />
        </span>
      </div>
    </article>
  )
}
