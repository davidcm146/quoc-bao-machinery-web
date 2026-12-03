"use client"

import { Link } from "@/i18n/navigation"
import { useEffect, useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type Cta = { label: string; href: string }
type Slide = { tag: string; title: string; desc: string; primaryCta: Cta; secondaryCta: Cta }

/** Hrefs don't change by locale, only the text (from messages/*.json "Hero.slides"). */
const SLIDE_HREFS: { primary: string; secondary: string }[] = [
  { primary: "#bao-gia", secondary: "/gioi-thieu" },
  { primary: routes.rental(), secondary: "#bao-gia" },
  { primary: "/san-pham", secondary: "/gioi-thieu" },
]

const SLIDE_DURATION = 5000

/** Slide 3 is the brand banner (already has its own text baked in); the rest use the placeholder. */
const SLIDE_IMAGES: (string | undefined)[] = [undefined, undefined, "/brand/hero-banner.jpg"]

/**
 * Relative slide offset (`diff` is always 0..total-1, from `(index - active + total) % total`):
 * 0 = the visible slide, total-1 = the one that just exited to the left, anything
 * else = waiting off-screen to the right, ready to slide in next.
 */
function offsetClass(diff: number, total: number) {
  if (diff === 0) return "translate-x-0"
  if (diff === total - 1) return "-translate-x-full"
  return "translate-x-full"
}

/** Hero slider (design-spec "Trang chủ" slide 1): autoplay, slides right→left, yellow progress bar. */
export function Hero() {
  const t = useTranslations("Hero")
  const slides: Slide[] = SLIDE_HREFS.map((hrefs, i) => ({
    tag: t(`slides.${i}.tag`),
    title: t(`slides.${i}.title`, { name: siteConfig.name }),
    desc: t(`slides.${i}.desc`),
    primaryCta: { label: t(`slides.${i}.primaryCta`), href: hrefs.primary },
    secondaryCta: { label: t(`slides.${i}.secondaryCta`), href: hrefs.secondary },
  }))
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_DURATION)
    return () => clearInterval(timer)
  }, [active, slides.length])

  return (
    <section aria-label={t("ariaLabel")} className="relative h-[420px] overflow-hidden bg-brand-dark md:h-145">
      {slides.map((slide, index) => {
        const diff = (index - active + slides.length) % slides.length
        return (
          <div
            key={index}
            aria-hidden={index !== active}
            className={cn(
              "absolute inset-0 transition-transform duration-700 ease-in-out",
              offsetClass(diff, slides.length)
            )}
          >
            <ImagePlaceholder
              tone="dark"
              label={t("slideLabel", { n: index + 1 })}
              src={SLIDE_IMAGES[index]}
              className="absolute inset-0 size-full rounded-none"
            />

            {/* Slide 3's banner already carries its own text and branding: no overlay, no caption. */}
            {index !== 2 && (
              <>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/15 to-transparent"
                />

                {/* Text travels with its own slide so it enters/exits together with the background */}
                <div className="relative z-10 container-page flex h-full flex-col justify-center gap-5 text-brand-dark-foreground">
                  <div className="flex max-w-xl flex-col gap-4">
                    <span className="w-fit rounded-full bg-primary/30 px-3 py-1 text-xs font-extrabold tracking-[0.1em] text-brand-dark-foreground ring-1 ring-white/20">
                      {slide.tag}
                    </span>
                    {/* One H1 per page: slide 3 has no caption (its banner image is the content), so
                        slide 1 carries it instead. `text-brand-dark-foreground` must be explicit:
                        globals.css hard-codes a dark color on every heading tag, which otherwise
                        wins over the inherited white. */}
                    {index === 0 ? (
                      <h1 className="text-2xl leading-tight font-bold text-brand-dark-foreground md:text-[2.75rem]">
                        {slide.title}
                      </h1>
                    ) : (
                      <p className="text-2xl leading-tight font-bold text-brand-dark-foreground md:text-[2.75rem]">
                        {slide.title}
                      </p>
                    )}
                    <p className="max-w-md text-base text-brand-dark-foreground/80 md:text-lg">{slide.desc}</p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <Button
                        asChild
                        size="lg"
                        className="h-12 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85"
                      >
                        <Link href={slide.primaryCta.href}>
                          {slide.primaryCta.label}
                          <ArrowRightIcon data-icon="inline-end" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="h-12 border-white/40 bg-transparent px-6 text-base text-brand-dark-foreground hover:bg-white/10 hover:text-brand-dark-foreground"
                      >
                        <Link href={slide.secondaryCta.href}>{slide.secondaryCta.label}</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )
      })}

      <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={t("slideLabel", { n: index + 1 })}
            aria-current={index === active}
            className="h-1 w-10 overflow-hidden rounded-full bg-white/25"
          >
            {index === active && (
              <span className="block h-full w-full origin-left animate-[bar_5s_linear_both] bg-gold" />
            )}
            {index < active && <span className="block h-full w-full bg-gold" />}
          </button>
        ))}
      </div>
    </section>
  )
}
