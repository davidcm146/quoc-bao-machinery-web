"use client"

import { useState } from "react"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { cn } from "@/lib/utils"

type Photo = { src: string; label: string }

/**
 * Two photos, one large up front and one peeking out from behind (offset
 * bottom-right, ring border). Click the big one up front to send it to the
 * back and bring the small one forward in its place — they swap with a
 * smooth sliding/scaling motion.
 *
 * Both photos are the same full-size box; only `transform` (scale + translate,
 * anchored at the bottom-right corner) makes one look big and one look small
 * and offset. Transform is the one animatable property that can't come out at
 * the wrong position — unlike animating width/height/right/bottom, it never
 * depends on a parent's percentage sizing or needs a `top`/`left` that would
 * have to transition to/from `auto`.
 */
export function StackedPhotos({ photos, className }: { photos: [Photo, Photo]; className?: string }) {
  const [frontIndex, setFrontIndex] = useState<0 | 1>(0)
  const backIndex = frontIndex === 0 ? 1 : 0

  return (
    <div className={cn("relative aspect-[4/3] w-full", className)}>
      {photos.map((photo, index) => {
        const isFront = index === frontIndex
        return (
          <button
            key={photo.src}
            type="button"
            onClick={() => isFront && setFrontIndex(backIndex)}
            aria-label={photo.label}
            tabIndex={isFront ? 0 : -1}
            style={{
              transform: isFront ? "none" : "translate(1rem, 1.5rem) scale(0.75)",
              transformOrigin: "bottom right",
            }}
            className={cn(
              "absolute inset-0 size-full overflow-hidden rounded-xl transition-transform duration-700 ease-in-out",
              isFront ? "z-0 cursor-pointer" : "z-10 pointer-events-none ring-4 ring-background"
            )}
          >
            <ImagePlaceholder label={photo.label} src={photo.src} className="size-full rounded-none [&>span]:hidden" />
          </button>
        )
      })}
    </div>
  )
}
