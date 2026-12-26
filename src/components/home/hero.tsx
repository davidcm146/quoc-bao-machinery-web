"use client"

import { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { siteConfig } from "@/config/site"

const SLIDE_DURATION = 5000

/** All 3 slides are ready-made marketing banners (logo, copy, hotline, CTA already
 * baked into the image) — no text/CTA overlay is rendered on top of any of them.
 * `width`/`height` are the files' real pixel dimensions: the 3 banners were exported
 * at slightly different ratios (~2.48:1 and ~3:1), so the section below sizes itself
 * to the active slide's own ratio instead of one fixed ratio for all 3. */
const SLIDES: { src: string; width: number; height: number }[] = [
  { src: "/brand/site/hero-banner-rental.jpg", width: 2560, height: 1032 },
  { src: "/brand/site/hero-banner-daf.jpg", width: 2560, height: 854 },
  { src: "/brand/site/hero-banner-screw-press.jpg", width: 2560, height: 1028 },
]

/**
 * Hero banner (design-spec "Trang chủ" slide 1): Embla Carousel — proper
 * finger/mouse-follow dragging and a seamless infinite loop (no "long way
 * round" animation on wrap) are exactly what Embla is for, instead of
 * hand-rolling clone-slide and drag-tracking logic ourselves.
 * `stopOnInteraction: false` is the autoplay pause behavior: dragging, or
 * using prev/next, resets the 5s timer instead of stopping it for good.
 * No dot indicators (dropped — they sat awkwardly over the info bar below).
 */
export function Hero() {
  const t = useTranslations("Hero")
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

  // Height is a straight percentage of width (vw), matching the ACTIVE slide's own
  // ratio, with no min/max clamp — the section is always exactly as tall as the full-
  // bleed image needs, at any browser width, so `fit="contain"` never has a mismatched
  // box to letterbox. Plain vw units are used rather than the `aspect-ratio` CSS
  // property, which previously broke Embla's width measurement in Safari here (see git
  // history).
  const activeSlide = SLIDES[selectedIndex]
  const heightVw = (100 / (activeSlide.width / activeSlide.height)).toFixed(3)

  return (
    <section
      aria-label={t("ariaLabel")}
      className="relative overflow-hidden bg-brand-dark transition-[height] duration-300 ease-out"
      style={{ height: `${heightVw}vw` }}
    >
      {/* All 3 slide images are banners with their own baked-in text, so the page's
          one required H1 is here, visually hidden (SEO/screen readers only). */}
      <h1 className="sr-only">{t("pageTitle", { name: siteConfig.name })}</h1>

      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {SLIDES.map((slide, index) => (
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
                src={slide.src}
                sizes="100vw"
                priority={index === 0}
                fit="contain"
                className="absolute inset-0 size-full rounded-none"
              />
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
    </section>
  )
}
