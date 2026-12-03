import type { UploadContentType } from "./rules"

/*
 * Recognises a file from its first bytes ("magic bytes"), whatever its name or
 * declared type says. Storage only checks the declared Content-Type, so the
 * server reads these bytes before accepting an upload into a product/article.
 * Client-safe: the browser uses it too, to refuse a renamed file before uploading.
 */

/** How many leading bytes detectFileType needs. */
export const SNIFF_BYTES = 16

const ascii = (bytes: Uint8Array, start: number, end: number) =>
  String.fromCharCode(...bytes.subarray(start, end))

export function detectFileType(bytes: Uint8Array): UploadContentType | null {
  if (bytes.length < 12) return null

  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg"
  if (ascii(bytes, 0, 8) === "\x89PNG\r\n\x1a\n") return "image/png"
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "image/webp"
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) return "video/webm"

  // ISO base media files (AVIF, MP4) start with a "ftyp" box; its brand says which.
  if (ascii(bytes, 4, 8) === "ftyp") {
    const brand = ascii(bytes, 8, 12)
    if (brand === "avif" || brand === "avis") return "image/avif"
    // iPhone HEIC photos and QuickTime .mov share the box format but are not accepted.
    if (["heic", "heix", "hevc", "mif1", "msf1", "qt  "].includes(brand)) return null
    return "video/mp4"
  }
  return null
}
