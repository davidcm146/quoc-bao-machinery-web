import { useTranslations } from "next-intl"

import { AnimatedStat } from "@/components/shared/animated-stat"
import { revealDelay } from "@/lib/reveal"

const STAT_VALUES = ["9+", "216", "120+", "[xx] m²"]

export function StatsBand() {
  const t = useTranslations("StatsBand")
  const stats = STAT_VALUES.map((value, i) => ({ value, label: t(`labels.${i}`) }))

  return (
    <section aria-label={t("ariaLabel")} className="bg-brand-dark py-10 text-brand-dark-foreground">
      <dl className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            data-reveal="fade"
            style={revealDelay(index)}
            className="flex flex-col-reverse gap-1 border-l-[3px] border-gold pl-3.5 text-left"
          >
            <dt className="text-sm text-brand-dark-foreground/70">{stat.label}</dt>
            <dd className="text-3xl font-bold md:text-4xl">
              <AnimatedStat value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
