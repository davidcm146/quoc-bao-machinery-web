"use client"

import { Link } from "@/i18n/navigation"
import { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"
import { siteConfig } from "@/config/site"

type Cta = { label: string; href: string }
type Slide = { tag: string; title: string; desc: string; primaryCta: Cta; secondaryCta: Cta }

/** Hrefs don't change by locale, only the text (from messages/*.json "Hero.slides"). */
const SLIDE_HREFS: { primary: string; secondary: string }[] = [
  { primary: "#bao-gia", secondary: "/gioi-thieu" },
  { primary: routes.rental(), secondary: "#bao-gia" },
  { primary: "/san-pham", secondary: "/gioi-thieu" },
]

const SLIDE_DURATION = 5000

/** Slide 3 is the brand banner (already has its own text baked in); slides 1-2 are real
 * workshop/product photos behind the gradient overlay (design-spec "Trang chủ" slide 1). */
const SLIDE_IMAGES: (string | undefined)[] = [
  "/brand/site/screw-press-closeup.jpg",
  "/brand/site/shipping-delivery.jpg",
  "/brand/hero-banner.jpg",
]

/**
 * Hero banner (design-spec "Trang chủ" slide 1): Embla Carousel — proper
 * finger/mouse-follow dragging and a seamless infinite loop (no "long way
 * round" animation on wrap) are exactly what Embla is for, instead of
 * hand-rolling clone-slide and drag-tracking logic ourselves.
 * `stopOnInteraction: false` is the autoplay pause behavior: dragging, or
 * using the dots/prev/next, resets the 5s timer instead of stopping it for
 * good.
 */
export function Hero() {
  const t = useTranslations("Hero")
  const slides: Slide[] = SLIDE_HREFS.map((hrefs, i) => ({
    tag: t(`slides.${i}.tag`),
    title: t(`slides.${i}.title`, { name: siteConfig.name }),
    desc: t(`slides.${i}.desc`),
    primaryCta: { label: t(`slides.${i}.primaryCta`), href: hrefs.primary },
    secondaryCta: { label: t(`slides.${i}.secondaryCta`), href: hrefs.secondary },
  }))
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: SLIDE_DURATION, stopOnInteraction: false, stopOnMouseEnter: false }),
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi])

  return (
    <section aria-label={t("ariaLabel")} className="relative h-[420px] overflow-hidden bg-brand-dark md:h-145">
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              aria-hidden={index !== selectedIndex}
              // Embla just translates off-screen slides, it doesn't remove them from the
              // page — without this, their links/buttons would still be reachable by Tab
              // and read out by screen readers even while invisible.
              inert={index !== selectedIndex}
              className="relative h-full w-full shrink-0 grow-0 basis-full"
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
                    className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-dark/40 via-45% to-transparent"
                  />

                  <div className="relative z-10 container-page flex h-full flex-col justify-center gap-5 text-brand-dark-foreground [text-shadow:0_2px_12px_rgb(0_0_0_/_0.55)]">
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
                      <p className="max-w-md text-base text-brand-dark-foreground/90 md:text-lg">{slide.desc}</p>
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
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label={t("prevSlideLabel")}
        className="absolute top-1/2 left-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 md:left-6"
      >
        <ChevronLeftIcon className="size-5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label={t("nextSlideLabel")}
        className="absolute top-1/2 right-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 md:right-6"
      >
        <ChevronRightIcon className="size-5" aria-hidden />
      </button>

      <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => emblaApi?.scrollTo(index)}
            aria-label={t("slideLabel", { n: index + 1 })}
            aria-current={index === selectedIndex}
            className={`size-2.5 rounded-full ${index === selectedIndex ? "bg-gold" : "bg-white/40 hover:bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  )
}
