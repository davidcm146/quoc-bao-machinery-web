export const locales = ["vi", "en"] as const
export type Locale = (typeof locales)[number]

/** One string per supported locale, e.g. a category name in Vietnamese and English. */
export type LocalizedText = Record<Locale, string>

/**
 * The value for one locale from a `_vi` / `_en` column pair:
 * `pickLocale(locale, { vi: row.nameVi, en: row.nameEn })`.
 */
export function pickLocale<T>(locale: Locale, values: Record<Locale, T>): T {
  return values[locale]
}
