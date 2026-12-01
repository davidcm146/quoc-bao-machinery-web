import { z } from "zod"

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

/**
 * One item of an `images` JSONB column. The file lives in object storage; only
 * its URL is stored. Alt text is required in Vietnamese (accessibility + image SEO)
 * and optional in English (falls back to Vietnamese on English pages).
 * Width/height let next/image reserve space and avoid layout shift.
 */
export const imageSchema = z.object({
  url: z.string().trim().min(1),
  altVi: z.string().trim().min(1, "Vui lòng nhập mô tả ảnh (alt)").max(200),
  altEn: z
    .string()
    .trim()
    .max(200)
    .nullable()
    .default(null)
    .transform((value) => value || null),
  width: z.number().int().positive().nullable().default(null),
  height: z.number().int().positive().nullable().default(null),
})
export type StoredImage = z.output<typeof imageSchema>

/** One item of a `videos` JSONB column: a YouTube link or an uploaded file URL. */
export const videoSchema = z.object({
  url: z.url("Link video không hợp lệ"),
})
export type StoredVideo = z.infer<typeof videoSchema>

/** An image as a page renders it: alt already resolved for the page's locale. */
export type ImageView = {
  url: string
  alt: string
  width: number | null
  height: number | null
}

/** Vietnamese phone: 0xxxxxxxxx or +84xxxxxxxxx; spaces, dots and dashes are stripped. */
export const vnPhoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s.-]/g, ""))
  .pipe(z.string().regex(/^(?:\+?84|0)(?:3|5|7|8|9|2\d)\d{7,8}$/, "Số điện thoại không hợp lệ"))

/** Fields the server sets – stripped from Admin input schemas. */
export const serverManagedKeys = { id: true, createdAt: true, updatedAt: true } as const
