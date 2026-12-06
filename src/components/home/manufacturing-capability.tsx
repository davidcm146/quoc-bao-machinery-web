import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"

/** design-spec "Trang chủ" §4 "Năng lực": asymmetric 3-photo collage + text, on a `bg-surface` band. */
export function ManufacturingCapability() {
  const t = useTranslations("ManufacturingCapability")

  return (
    <section aria-labelledby="capability-title" className="bg-surface">
      <div className="container-page grid items-center gap-16 py-14 md:py-20 lg:grid-cols-2">
        <div data-reveal suppressHydrationWarning className="grid grid-cols-2 grid-rows-[220px_220px] gap-3.5">
          <ImagePlaceholder
            label={t("imageLabel")}
            src="/brand/site/laser-cnc-workshop.jpg"
            className="row-span-2 h-full rounded-md"
          />
          <ImagePlaceholder label="" src="/brand/site/daf-khung-assembly.jpg" className="h-full rounded-md" />
          <ImagePlaceholder label="" src="/brand/site/screw-press-unit-2b.jpg" className="h-full rounded-md" />
        </div>

        <div data-reveal suppressHydrationWarning className="flex flex-col gap-4.5">
          <span className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("eyebrow")}</span>
          <h2 id="capability-title" className="text-3xl leading-tight font-extrabold text-primary uppercase md:text-4xl">
            {t("title")}
          </h2>
          <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
          <p className="max-w-md text-base leading-[1.8] text-[#3D4854]">{t("description")}</p>
          <Link href="/gioi-thieu" className="mt-1 flex w-fit items-center gap-2 text-sm font-bold text-primary">
            {t("cta")}
            <ArrowRightIcon className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
