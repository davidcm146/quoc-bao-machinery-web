"use client"

import { useState } from "react"
import { PlayIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { cn } from "@/lib/utils"
import type { ImageView, VideoView } from "@/types/common"

type GalleryItem = { type: "image"; image: ImageView } | { type: "video"; video: VideoView }

/**
 * Main view + thumbnail rail (design-spec "Gallery"). Photos and videos share one
 * rail: photos first (the first one is the product's cover), then every video.
 * A video thumbnail shows a frame of the video with a play badge; picking it plays
 * the video in the main view: an uploaded file in a <video> element, a YouTube
 * link in YouTube's player. Switching to another item unmounts the player, which
 * stops playback.
 */
export function ProductGallery({ images, videos }: { images: ImageView[]; videos: VideoView[] }) {
  const t = useTranslations("ProductGallery")
  const [active, setActive] = useState(0)
  const items: GalleryItem[] = [
    ...images.map((image) => ({ type: "image" as const, image })),
    ...videos.map((video) => ({ type: "video" as const, video })),
  ]
  const current = items[active]

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row-reverse sm:gap-3">
      <div className="relative min-w-0 flex-1">
        {current?.type === "video" ? (
          <VideoPlayer key={active} video={current.video} label={t("videoLabel")} />
        ) : (
          <ImagePlaceholder
            label={current?.image.alt ?? t("mainImageLabel")}
            src={current?.image.url}
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority={active === 0}
            className="aspect-square w-full rounded-xl sm:aspect-[4/3]"
          />
        )}
        {items.length > 1 && current?.type === "image" && (
          <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            {active + 1}/{items.length}
          </span>
        )}
      </div>

      {items.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:flex sm:max-h-[34rem] sm:w-[76px] sm:shrink-0 sm:flex-col sm:overflow-y-auto">
          {items.map((item, index) => (
            <button
              key={item.type === "image" ? item.image.url : item.video.url}
              type="button"
              onClick={() => setActive(index)}
              aria-label={
                item.type === "image"
                  ? t("photoLabel", { n: index + 1 })
                  : t("videoThumbLabel", { n: index - images.length + 1 })
              }
              aria-current={active === index}
              className={cn(
                "relative aspect-square shrink-0 overflow-hidden rounded-lg border bg-surface",
                active === index && "border-2 border-primary"
              )}
            >
              {item.type === "image" ? (
                <ImagePlaceholder
                  label={item.image.alt}
                  src={item.image.url}
                  sizes="96px"
                  className="size-full rounded-none [&>span]:hidden"
                />
              ) : (
                <VideoThumbnail video={item.video} />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const playerClassName = "aspect-square w-full rounded-xl bg-black sm:aspect-[4/3]"

function VideoPlayer({ video, label }: { video: VideoView; label: string }) {
  if (video.kind === "YOUTUBE") {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
        title={label}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className={playerClassName}
      />
    )
  }
  // object-contain: a portrait phone video is shown whole (black bars), not cropped.
  return (
    <video
      src={video.url}
      controls
      autoPlay
      playsInline
      preload="metadata"
      aria-label={label}
      className={cn(playerClassName, "object-contain")}
    />
  )
}

/** A still of the video (YouTube's thumbnail, or the file's opening frame) with a play badge. */
function VideoThumbnail({ video }: { video: VideoView }) {
  return (
    <>
      {video.kind === "YOUTUBE" ? (
        // A small remote thumbnail from YouTube's image host; not worth routing through next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      ) : (
        // `#t=0.1` makes Safari draw the first frame instead of a blank box.
        <video
          src={`${video.url}#t=0.1`}
          muted
          playsInline
          preload="metadata"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none size-full object-cover"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-black/25" aria-hidden>
        <span className="flex size-7 items-center justify-center rounded-full bg-white/90 text-brand-dark">
          <PlayIcon className="size-3.5 translate-x-px fill-current" />
        </span>
      </span>
    </>
  )
}
