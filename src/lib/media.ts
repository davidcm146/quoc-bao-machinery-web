import { z } from "zod"

import { mediaUrl, typeOfKey } from "@/lib/storage/rules"
import {
  imageSchema,
  videoSchema,
  youtubeId,
  type ImageView,
  type StoredImage,
  type StoredVideo,
  type VideoView,
} from "@/types/common"
import type { Locale } from "@/types/i18n"

/*
 * Helpers for the `images` / `videos` JSONB columns, shared by every feature's
 * mappers and mutations. Bad JSON in the database must not break a page, so
 * invalid items are dropped instead of throwing.
 */

function parseItems<T>(schema: z.ZodType<T>, value: unknown): T[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    const parsed = schema.safeParse(item)
    return parsed.success ? [parsed.data] : []
  })
}

export const parseImages = (value: unknown): StoredImage[] => parseItems(imageSchema, value)

export const parseVideos = (value: unknown): StoredVideo[] => parseItems(videoSchema, value)

/** Alt text in the page's locale; English pages fall back to the Vietnamese alt. */
export function toImageView(image: StoredImage, locale: Locale): ImageView {
  return {
    url: mediaUrl(image.key),
    alt: (locale === "en" && image.altEn) || image.altVi,
    width: image.width,
    height: image.height,
  }
}

/** First image (main / cover), or null when there is none. */
export function mainImageView(value: unknown, locale: Locale): ImageView | null {
  const [first] = parseImages(value)
  return first ? toImageView(first, locale) : null
}

export function toVideoView(video: StoredVideo): VideoView {
  if (video.kind === "YOUTUBE") {
    return { kind: "YOUTUBE", youtubeId: youtubeId(video.url) ?? "", url: video.url }
  }
  return {
    kind: "FILE",
    url: mediaUrl(video.key),
    contentType: typeOfKey(video.key)?.contentType ?? "video/mp4",
  }
}

/** Storage keys of every file a record uses (images + uploaded videos; YouTube links have none). */
export function fileKeys(media: { images?: StoredImage[]; videos?: StoredVideo[] }): string[] {
  return [
    ...(media.images ?? []).map((image) => image.key),
    ...(media.videos ?? []).flatMap((video) => (video.kind === "FILE" ? [video.key] : [])),
  ]
}
