"use client"

import { useState } from "react"
import { PlayIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { cn } from "@/lib/utils"
import type { ImageView, VideoView } from "@/types/common"

/**
 * Main image + thumbnail rail (design-spec "Gallery"). A trailing "Video"
 * thumbnail is shown when there's at least one video; clicking it plays the
 * first one (the product schema allows several, this shows one at a time).
 */
export function ProductGallery({ images, videos }: { images: ImageView[]; videos: VideoView[] }) {
  const t = useTranslations("ProductGallery")
  const [active, setActive] = useState(0)
  const hasVideo = videos.length > 0
  const showingVideo = hasVideo && active === images.length
  const count = images.length + (hasVideo ? 1 : 0)
  const activeImage = images[active]

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row-reverse sm:gap-3">
      <div className="relative min-w-0 flex-1">
        {showingVideo ? (
          <video
            src={videos[0].url}
            controls
            className="aspect-square w-full rounded-xl bg-black object-cover sm:aspect-[4/3]"
          />
        ) : (
          <ImagePlaceholder
            label={activeImage?.alt ?? t("mainImageLabel")}
            src={activeImage?.url}
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority={active === 0}
            className="aspect-square w-full rounded-xl sm:aspect-[4/3]"
          />
        )}
        {count > 0 && (
          <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            {active + 1}/{count}
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:flex sm:w-[76px] sm:shrink-0 sm:flex-col">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={t("photoLabel", { n: index + 1 })}
            aria-current={active === index}
            className={cn(
              "aspect-square overflow-hidden rounded-lg border",
              active === index && "border-2 border-primary"
            )}
          >
            <ImagePlaceholder
              label={image.alt}
              src={image.url}
              sizes="96px"
              className="size-full rounded-none [&>span]:hidden"
            />
          </button>
        ))}
        {hasVideo && (
          <button
            type="button"
            onClick={() => setActive(images.length)}
            aria-label={t("watchVideoLabel")}
            aria-current={showingVideo}
            className={cn(
              "flex aspect-square items-center justify-center gap-1 rounded-lg border bg-surface text-[11px] font-semibold text-brand-dark",
              showingVideo && "border-2 border-primary"
            )}
          >
            <PlayIcon className="size-3.5" aria-hidden />
            Video
          </button>
        )}
      </div>
    </div>
  )
}
