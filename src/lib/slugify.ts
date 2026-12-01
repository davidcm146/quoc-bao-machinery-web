/**
 * Text → URL slug: lowercase, no Vietnamese diacritics, words joined by "-".
 * "Máy ép bùn trục vít đa đĩa" → "may-ep-bun-truc-vit-da-dia".
 * Client-safe: the Admin form uses it to suggest a slug, the Admin search to
 * match names typed without diacritics.
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // combining accents
    .replace(/[đĐ]/g, "d") // đ has no decomposed form
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}
