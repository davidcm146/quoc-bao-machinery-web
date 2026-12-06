import { PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { QuoteForm } from "@/components/home/quote-form"
import { siteConfig } from "@/config/site"

/** Closing CTA band (design-spec "Trang chủ" §5, nền `primary`). */
export function ContactCta() {
  const t = useTranslations("ContactCta")

  return (
    <section id="bao-gia" className="scroll-mt-20 bg-primary py-14 text-primary-foreground md:py-20">
      <div data-reveal suppressHydrationWarning className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
            {t("eyebrow")}
          </span>
          <h2 className="text-2xl text-white font-bold md:text-[2rem]">{t("title")}</h2>
          <p className="max-w-md text-primary-foreground/85">{t("description")}</p>
          <a
            href={siteConfig.contact.hotlineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-3"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground">
              <PhoneIcon className="size-5" aria-hidden />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-primary-foreground/80">{t("hotlineLabel")}</span>
              <span className="text-xl font-bold">{siteConfig.contact.hotline}</span>
            </span>
          </a>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl bg-card p-6 text-card-foreground shadow-xl">
          <h3 className="text-lg font-bold text-brand-dark">{t("formTitle")}</h3>
          <QuoteForm />
        </div>
      </div>
    </section>
  )
}
