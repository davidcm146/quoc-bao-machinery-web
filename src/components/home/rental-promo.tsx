import { Link } from "@/i18n/navigation"
import { CheckIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"

const BENEFIT_COUNT = 3

/** Dark band promoting the rental service (design-spec "Trang chủ" §5). */
export function RentalPromo() {
  const t = useTranslations("RentalPromo")
  const benefits = Array.from({ length: BENEFIT_COUNT }, (_, i) => t(`benefits.${i}`))

  return (
    <section aria-labelledby="rental-title" className="bg-surface py-14 md:py-20">
      <div
        data-reveal
        className="container-page grid overflow-hidden rounded-2xl bg-brand-dark text-brand-dark-foreground lg:grid-cols-2"
      >
        <div className="flex flex-col gap-4 p-7 md:p-10">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
            {t("eyebrow")}
          </span>
          <h2 id="rental-title" className="text-2xl text-white font-bold md:text-[2rem]">
            {t("title")}
          </h2>
          <p className="max-w-md text-brand-dark-foreground/80">{t("description")}</p>
          <ul className="flex flex-col gap-2.5">
            {benefits.map((text, index) => (
              <li key={index} className="flex items-center gap-3 text-sm">
                <CheckIcon className="size-4 shrink-0 text-gold" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="h-11 bg-gold px-5 text-gold-foreground hover:bg-gold/85">
              <Link href={routes.rental()}>{t("ctaView")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-white/40 bg-transparent px-5 text-brand-dark-foreground hover:bg-white/10 hover:text-brand-dark-foreground"
            >
              <Link href={`${routes.rental()}#yeu-cau-thue`}>{t("ctaRequest")}</Link>
            </Button>
          </div>
        </div>
        <ImagePlaceholder
          tone="dark"
          label={t("imageLabel")}
          src="/brand/site/screw-press-cartridges.jpg"
          className="h-78 w-full rounded-none lg:h-[400px]"
        />
      </div>
    </section>
  )
}
