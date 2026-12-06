import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { getArticleCategoryByCode } from "@/features/articles/categories"
import { getArticleSummaries } from "@/features/articles/queries"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { getTypedLocale } from "@/i18n/get-locale"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

const PROJECT_CATEGORY = "PROJECT" as const

/** design-spec "Trang chủ" §7 "Dự án tiêu biểu": reuses `Article.category = "PROJECT"`
 * (the existing "Tin dự án" concept) rather than a dedicated Project model. */
export async function FeaturedProjects() {
  const locale = await getTypedLocale()
  const t = await getTranslations("FeaturedProjects")
  const tCommon = await getTranslations("Common")
  const projects = await getArticleSummaries({ locale, category: PROJECT_CATEGORY, limit: 3 })

  if (projects.length === 0) return null
  const categoryLabel = getArticleCategoryByCode(PROJECT_CATEGORY)?.name[locale] ?? PROJECT_CATEGORY

  return (
    <section aria-labelledby="projects-title" className="container-page flex flex-col gap-11 py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div data-reveal suppressHydrationWarning className="flex flex-col gap-3">
          <span className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("eyebrow")}</span>
          <h2 id="projects-title" className="text-[1.75rem] leading-tight font-extrabold text-primary uppercase md:text-[2.125rem]">
            {t("title")}
          </h2>
          <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
        </div>
        <Link href={routes.newsCategory(PROJECT_CATEGORY)} className="flex items-center gap-2 text-sm font-bold text-primary">
          {t("viewAll")}
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>

      <ul className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.slug} data-reveal suppressHydrationWarning style={revealDelay(index, 100)} className="group relative h-95 overflow-hidden rounded-md">
            <Link href={routes.article(project.slug)} className="block h-full">
              <ImagePlaceholder
                label={project.image?.alt || tCommon("articleImageLabel")}
                src={project.image?.url}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="absolute inset-0 size-full rounded-none transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#081624] from-0% via-[#081624]/10 via-40% to-transparent"
              />
              <span className="absolute inset-x-6 bottom-5.5 flex flex-col gap-2.5 text-white">
                <span className="w-fit rounded bg-gold px-2.5 py-1 text-xs font-extrabold tracking-[0.06em] text-gold-foreground uppercase">
                  {categoryLabel}
                </span>
                <strong className="text-xl leading-tight font-bold">{project.title}</strong>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
