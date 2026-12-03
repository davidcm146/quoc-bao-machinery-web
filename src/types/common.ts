import { z } from "zod"

import { imageKeySchema, videoKeySchema } from "@/lib/storage/rules"

/*
 * Building blocks shared by the entity schemas in src/features/*.
 * Each entity schema mirrors one database table (camelCase field names, as in
 * Prisma Client); mappers convert storage types into these shapes.
 */

export const idSchema = z.string().regex(/^\d{1,19}$/, "Id không hợp lệ")

const MAX_BIGINT = BigInt("9223372036854775807")

export function parseId(value: unknown): bigint | null {
  const parsed = idSchema.safeParse(value)
  if (!parsed.success) return null
  const id = BigInt(parsed.data)
  return id > BigInt(0) && id <= MAX_BIGINT ? id : null
}

export const slugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug chỉ gồm chữ thường không dấu, số và dấu gạch ngang")

export const timestampsSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date(),
})

/** One item of a `faqs_vi` / `faqs_en` JSONB column. */
export const faqItemSchema = z.object({
  question: z.string().trim().min(1),
  answer: z.string().trim().min(1),
})
export type FaqItem = z.infer<typeof faqItemSchema>

export const imageSchema = z.object({
  key: imageKeySchema,
  altVi: z.string().trim().min(1, "Vui lòng nhập mô tả ảnh (alt)").max(200),
  altEn: z
    .string()
    .trim()
    .max(200)
    .nullish()
    .transform((value) => value || null),
  width: z
    .number()
    .int()
    .positive()
    .nullish()
    .transform((value) => value ?? null),
  height: z
    .number()
    .int()
    .positive()
    .nullish()
    .transform((value) => value ?? null),
})
export type StoredImage = z.output<typeof imageSchema>

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
])
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/

export function youtubeId(link: string): string | null {
  let url: URL
  try {
    url = new URL(link)
  } catch {
    return null
  }
  const id =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : YOUTUBE_HOSTS.has(url.hostname)
        ? url.pathname === "/watch"
          ? url.searchParams.get("v")
          : url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]
        : null
  return id && YOUTUBE_ID.test(id) ? id : null
}

export const videoSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("YOUTUBE"),
    url: z
      .string()
      .trim()
      .refine((value) => youtubeId(value) !== null, "Link YouTube không hợp lệ"),
  }),
  z.object({
    kind: z.literal("FILE"),
    key: videoKeySchema,
  }),
])
export type StoredVideo = z.infer<typeof videoSchema>

/** An image as a page renders it: URL built from the key, alt resolved for the page's locale. */
export type ImageView = {
  url: string
  alt: string
  width: number | null
  height: number | null
}

/** A video as a page renders it: an embedded YouTube player, or a <video> element. */
export type VideoView =
  { kind: "YOUTUBE"; youtubeId: string; url: string } | { kind: "FILE"; url: string; contentType: string }

/** Vietnamese phone: 0xxxxxxxxx or +84xxxxxxxxx; spaces, dots and dashes are stripped. */
export const vnPhoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s.-]/g, ""))
  .pipe(z.string().regex(/^(?:\+?84|0)(?:3|5|7|8|9|2\d)\d{7,8}$/, "Số điện thoại không hợp lệ"))

/** Fields the server sets – stripped from Admin input schemas. */
export const serverManagedKeys = { id: true, createdAt: true, updatedAt: true } as const
