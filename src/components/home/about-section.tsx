import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { AnimatedStat } from "@/components/shared/animated-stat"
import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { siteConfig } from "@/config/site"

/** design-spec "Trang chủ" §3 "Về chúng tôi": intro text + 2 stat boxes + rental poster photo. */
export function AboutSection() {
  const t = useTranslations("About")

  return (
    <section aria-labelledby="about-title" className="container-page grid gap-16 py-14 md:py-20 lg:grid-cols-2">
      <div data-reveal suppressHydrationWarning className="flex flex-col gap-4.5">
        <span className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{t("eyebrow")}</span>
        <h2 id="about-title" className="text-3xl leading-tight font-extrabold text-primary uppercase md:text-4xl">
          {t("title")}
        </h2>
        <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
        <p className="text-base leading-[1.8] text-[#3D4854]">{t("description", { name: siteConfig.name })}</p>

        <div className="mt-1.5 grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1 border-l-4 border-primary bg-surface px-5 py-4.5">
            <strong className="text-4xl leading-none font-extrabold text-primary">
              <AnimatedStat value={t("stat1Value")} />
            </strong>
            <span className="text-sm font-semibold text-[#3D4854]">{t("stat1Label")}</span>
          </div>
          <div className="flex flex-col gap-1 border-l-4 border-gold bg-[#FFFBEB] px-5 py-4.5">
            <strong className="text-4xl leading-none font-extrabold text-[#A16207]">
              <AnimatedStat value={t("stat2Value")} />
            </strong>
            <span className="text-sm font-semibold text-[#3D4854]">{t("stat2Label")}</span>
          </div>
        </div>

        <Button asChild size="lg" className="mt-1 h-12 w-fit px-6 uppercase">
          <Link href="/gioi-thieu">
            {t("cta")}
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>
      </div>

      <div data-reveal suppressHydrationWarning className="relative pb-8 pl-8">
        <span aria-hidden className="absolute bottom-0 left-0 h-[70%] w-[70%] rounded-md border-4 border-gold" />
        {/* The source banner is a wide marketing graphic (logo + machine photo + checklist, all
            in one landscape image); showing it uncropped in this portrait slot needs
            fit="contain" (whitespace top/bottom) instead of cover, which would always
            have to cut some of those elements out. */}
        <ImagePlaceholder
          label={t("posterImageLabel")}
          src="/brand/site/hero-banner-rental.jpg"
          fit="contain"
          className="relative aspect-[4/5] w-full rounded-md bg-background"
        />
      </div>
    </section>
  )
}
