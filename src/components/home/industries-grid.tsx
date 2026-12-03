import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

/** TODO: replace with `HomePage.industries` from Payload. Slugs stay stable across locales. */
const INDUSTRY_SLUGS = [
  "thuc-pham-do-uong",
  "cao-su",
  "nuoc-cap-nuoc-thai-do-thi",
  "chan-nuoi-giet-mo",
  "det-nhuom",
  "giay-in-an",
  "hoa-chat-my-pham",
  "khu-cong-nghiep",
]

export function IndustriesGrid() {
  const t = useTranslations("IndustriesGrid")
  const industries = INDUSTRY_SLUGS.map((slug, i) => ({ slug, name: t(`industries.${i}`) }))

  return (
    <section aria-labelledby="industries-title" className="container-page py-14 md:py-20">
      <div
        data-reveal
        className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5"
      >
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            {t("eyebrow")}
          </span>
          <h2 id="industries-title" className="text-2xl font-bold md:text-[2rem]">
            {t("title")}
          </h2>
        </div>
        <Link
          href={routes.newsCategory("PROJECT")}
          className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {t("viewAll")}
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {industries.map((industry, index) => (
          <li key={industry.slug} data-reveal style={revealDelay(index, 60)}>
            <Link
              href={routes.newsCategory("PROJECT")}
              className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl"
            >
              <ImagePlaceholder
                label={t("imageLabel")}
                className="absolute inset-0 size-full rounded-none [&>span]:hidden"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/10 to-transparent"
              />
              <span className="relative p-3 text-sm font-bold text-white">{industry.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
