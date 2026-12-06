import { HeartHandshakeIcon, type LucideIcon, ShieldCheckIcon, UsersRoundIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { revealDelay } from "@/lib/reveal"

const REASON_ICONS: LucideIcon[] = [ShieldCheckIcon, HeartHandshakeIcon, UsersRoundIcon]
const REASON_COUNT = 3

/** design-spec "Trang chủ" §8 "Vì sao chọn chúng tôi": text left, 3 icon reasons right. */
export function WhyChooseUs() {
  const t = useTranslations("WhyChooseUs")
  const reasons = Array.from({ length: REASON_COUNT }, (_, i) => ({
    icon: REASON_ICONS[i],
    title: t(`reasons.${i}.title`),
    text: t(`reasons.${i}.text`),
  }))

  return (
    <section aria-labelledby="why-title" className="container-page grid gap-16 py-14 md:py-20 lg:grid-cols-2">
      <div data-reveal suppressHydrationWarning className="flex flex-col gap-4.5">
        <span className="text-[15px] font-bold tracking-[0.12em] text-muted-foreground uppercase">{t("kicker")}</span>
        <h2 id="why-title" className="text-3xl leading-tight font-extrabold text-primary uppercase md:text-[2.625rem]">
          {t("title")}
        </h2>
        <p className="mt-1.5 text-base leading-[1.8] text-[#3D4854]">{t("description")}</p>
      </div>

      <ul className="flex flex-col gap-9">
        {reasons.map(({ icon: Icon, title, text }, index) => (
          <li key={index} data-reveal suppressHydrationWarning style={revealDelay(index, 100)} className="flex items-start gap-6">
            <span className="flex size-18 shrink-0 items-center justify-center text-primary">
              <Icon className="size-16" strokeWidth={1.4} aria-hidden />
            </span>
            <div className="flex flex-col gap-2 pt-1">
              <h3 className="text-2xl leading-tight font-extrabold text-foreground uppercase">{title}</h3>
              <p className="text-[15px] leading-relaxed text-[#3D4854]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
