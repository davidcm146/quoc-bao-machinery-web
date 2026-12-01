"use client"

import { useState } from "react"
import { PlayIcon } from "lucide-react"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { cn } from "@/lib/utils"

/**
 * Main image + thumbnail rail (design-spec "Gallery"). A trailing "Video"
 * thumbnail is shown when `hasVideo`; the poster loads first and the real
 * video only fetches once clicked (tech-spec §1).
 */
export function ProductGallery({ images, hasVideo = false }: { images: string[]; hasVideo?: boolean }) {
  const [active, setActive] = useState(0)
  const showingVideo = hasVideo && active === images.length
  const count = images.length + (hasVideo ? 1 : 0)

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row-reverse sm:gap-3">
      <div className="relative min-w-0 flex-1">
        <ImagePlaceholder
          label={showingVideo ? "Video sản phẩm" : "Ảnh chính sản phẩm"}
          className="aspect-square w-full rounded-xl sm:aspect-[4/3]"
        />
        <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
          {active + 1}/{count}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:flex sm:w-[76px] sm:shrink-0 sm:flex-col">
        {images.map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Ảnh ${index + 1}`}
            aria-current={active === index}
            className={cn(
              "aspect-square overflow-hidden rounded-lg border",
              active === index && "border-2 border-primary"
            )}
          >
            <ImagePlaceholder label={`${index + 1}`} className="size-full rounded-none [&>span]:hidden" />
          </button>
        ))}
        {hasVideo && (
          <button
            type="button"
            onClick={() => setActive(images.length)}
            aria-label="Xem video sản phẩm"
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
