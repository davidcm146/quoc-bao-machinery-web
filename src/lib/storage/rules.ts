import { z } from "zod"

/*
 * Upload rules shared by the browser (instant feedback before uploading) and the
 * server (the presigned URL is only signed for files that pass them).
 * Client-safe: no secrets here.
 *
 * Files live in a Cloudflare R2 bucket under
 *   <folder>/<yyyy>/<mm>/<uuid>.<ext>      e.g. products/2026/12/8f3a…c1.jpg
 * The database stores only that key; the public URL is NEXT_PUBLIC_MEDIA_URL + "/" + key,
 * so moving to another bucket or domain never requires a data migration.
 */

export const uploadKinds = {
  image: {
    label: "ảnh",
    maxBytes: 10 * 1024 * 1024,
    // No SVG (can carry scripts) and no GIF (huge files): convert to WebP/JPEG first.
    types: { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" },
  },
  video: {
    label: "video",
    maxBytes: 200 * 1024 * 1024,
    types: { "video/mp4": "mp4", "video/webm": "webm" },
  },
} as const

export type UploadKind = keyof typeof uploadKinds
export type UploadContentType = {
  [K in UploadKind]: keyof (typeof uploadKinds)[K]["types"]
}[UploadKind]

/** Which kinds each folder accepts. Article videos go inside the content HTML (rich-text editor). */
export const uploadFolders = {
  products: ["image", "video"],
  articles: ["image", "video"],
} as const satisfies Record<string, readonly UploadKind[]>

export type UploadFolder = keyof typeof uploadFolders

const folderNames = Object.keys(uploadFolders) as [UploadFolder, ...UploadFolder[]]

/** File extension for an allowed content type, or null. */
export function extensionFor(kind: UploadKind, contentType: string): string | null {
  const types: Record<string, string> = uploadKinds[kind].types
  return types[contentType] ?? null
}

function formatMegabytes(bytes: number): string {
  return `${Math.round(bytes / 1024 / 1024)} MB`
}

/** What the browser sends to get a presigned URL: a description of the file, never the file. */
export const uploadRequestSchema = z
  .object({
    folder: z.enum(folderNames),
    kind: z.enum(["image", "video"]),
    contentType: z.string().max(100),
    size: z.number().int().positive("Tệp rỗng"),
  })
  .superRefine((request, ctx) => {
    const rule = uploadKinds[request.kind]
    const allowedKinds: readonly UploadKind[] = uploadFolders[request.folder]
    if (!allowedKinds.includes(request.kind)) {
      ctx.addIssue({ code: "custom", path: ["kind"], message: `Không thể tải ${rule.label} lên mục này` })
      return
    }
    if (!extensionFor(request.kind, request.contentType)) {
      const allowed = Object.values(rule.types).join(", ").toUpperCase()
      ctx.addIssue({
        code: "custom",
        path: ["contentType"],
        message: `Chỉ nhận ${rule.label} định dạng ${allowed}`,
      })
    }
    if (request.size > rule.maxBytes) {
      ctx.addIssue({
        code: "custom",
        path: ["size"],
        message: `${rule.label[0].toUpperCase()}${rule.label.slice(1)} tối đa ${formatMegabytes(rule.maxBytes)}`,
      })
    }
  })
export type UploadRequest = z.infer<typeof uploadRequestSchema>

/* ---- Storage keys --------------------------------------------------- */

const keyPattern = (kind: UploadKind) =>
  new RegExp(
    `^(?:${folderNames.join("|")})/\\d{4}/\\d{2}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(?:${Object.values(uploadKinds[kind].types).join("|")})$`
  )

export const imageKeySchema = z.string().regex(keyPattern("image"), "Ảnh không hợp lệ, hãy tải lại")
export const videoKeySchema = z.string().regex(keyPattern("video"), "Video không hợp lệ, hãy tải lại")

/** Any key this app creates, whatever the kind. */
export function isStorageKey(value: string): boolean {
  return keyPattern("image").test(value) || keyPattern("video").test(value)
}

/** Every storage key mentioned in a text, e.g. image URLs inside an article's HTML content. */
export function findStorageKeys(text: string): string[] {
  const anyKey = new RegExp(
    `${keyPattern("image").source.slice(1, -1)}|${keyPattern("video").source.slice(1, -1)}`,
    "g"
  )
  return text.match(anyKey) ?? []
}

/** Folder of a key ("products/2026/…" → "products"). */
export function folderOf(key: string): string {
  return key.slice(0, key.indexOf("/"))
}

/** Kind and content type implied by a key's extension. */
export function typeOfKey(key: string): { kind: UploadKind; contentType: UploadContentType } | null {
  const extension = key.slice(key.lastIndexOf(".") + 1)
  for (const kind of Object.keys(uploadKinds) as UploadKind[]) {
    const types: Record<string, string> = uploadKinds[kind].types
    const contentType = Object.keys(types).find((type) => types[type] === extension)
    if (contentType) return { kind, contentType: contentType as UploadContentType }
  }
  return null
}

/** Public URL of a stored file. Empty base (storage not set up) gives a root-relative path. */
export function mediaUrl(key: string): string {
  const base = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(/\/+$/, "")
  return `${base}/${key}`
}
