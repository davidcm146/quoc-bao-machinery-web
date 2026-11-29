export const locales = ["vi", "en"] as const
export type Locale = (typeof locales)[number]

/** One string per supported locale, e.g. a category name in Vietnamese and English. */
export type LocalizedText = Record<Locale, string>
