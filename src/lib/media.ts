import { z } from "zod"

import { imageSchema, videoSchema, type ImageView, type StoredImage, type StoredVideo } from "@/types/common"
import type { Locale } from "@/types/i18n"

/*
 * Helpers for the `images` / `videos` JSONB columns, shared by every feature's
 * mappers. Bad JSON in the database must not break a page, so invalid items are
 * dropped instead of throwing.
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
    url: image.url,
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
