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
 * baked into the image) — no text/CTA overlay is rendered on top of any of them. */
const SLIDE_IMAGES: string[] = [
  "/brand/site/hero-banner-rental.jpg",
  "/brand/site/hero-banner-daf.jpg",
  "/brand/site/hero-banner-screw-press.jpg",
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

  return (
    <section
      aria-label={t("ariaLabel")}
      // Height tracks width continuously (≈ the banners' own ~2.5:1 ratio) instead of
      // jumping between fixed per-breakpoint values, so `fit="contain"` below never has
      // to show a large mismatched gap. A plain `h-[clamp(...)]` is used instead of the
      // `aspect-ratio` CSS property, which previously broke Embla's width measurement in
      // Safari (see git history) — clamp() computes a height with no such side effect.
      className="relative h-[clamp(220px,40vw,480px)] overflow-hidden bg-brand-dark"
    >
      {/* All 3 slide images are banners with their own baked-in text, so the page's
          one required H1 is here, visually hidden (SEO/screen readers only). */}
      <h1 className="sr-only">{t("pageTitle", { name: siteConfig.name })}</h1>

      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full">
          {SLIDE_IMAGES.map((src, index) => (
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
                src={src}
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
