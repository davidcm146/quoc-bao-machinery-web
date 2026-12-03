import { useTranslations } from "next-intl"

import { revealDelay } from "@/lib/reveal"

const STEP_COUNT = 5

/** design-spec "Trang chủ" §5 "Quy trình 5 bước" — simplified without the draw-on-scroll line. */
export function ProcessSteps() {
  const t = useTranslations("ProcessSteps")
  const steps = Array.from({ length: STEP_COUNT }, (_, i) => ({
    title: t(`steps.${i}.title`),
    text: t(`steps.${i}.text`),
  }))

  return (
    <section aria-labelledby="process-title" className="container-page py-14 md:py-20">
      <div data-reveal className="mb-10 flex max-w-2xl flex-col gap-2">
        <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
          <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
          {t("eyebrow")}
        </span>
        <h2 id="process-title" className="text-2xl font-bold md:text-[2rem]">
          {t("title")}
        </h2>
      </div>
      <ol className="relative flex flex-col gap-10 pl-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pl-0 lg:grid-cols-5">
        <span aria-hidden className="absolute top-0 bottom-0 left-6 w-0.5 bg-border sm:hidden" />
        {steps.map((step, index) => (
          <li
            key={index}
            data-reveal
            style={revealDelay(index, 100)}
            className="relative flex items-start gap-3 sm:flex-col sm:items-center sm:gap-3 sm:text-center"
          >
            {index < steps.length - 1 && (
              <span aria-hidden className="absolute top-7 left-1/2 hidden h-0.5 w-full bg-border lg:block" />
            )}
            <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground ring-6 ring-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-1 pt-2 sm:pt-0">
              <h3 className="text-base font-bold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
