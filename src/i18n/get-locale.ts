import { hasLocale, useLocale } from "next-intl"
import { getLocale } from "next-intl/server"

import { routing } from "@/i18n/routing"
import type { Locale } from "@/types/i18n"

function narrow(locale: string): Locale {
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale
}

/** `getLocale()` narrowed to our `Locale` union, for async Server Components that
 * need the current locale to query the database (e.g. `getProductSummaries`). */
export async function getTypedLocale(): Promise<Locale> {
  return narrow(await getLocale())
}

/** `useLocale()` narrowed to our `Locale` union, for sync Client/Server Components. */
export function useTypedLocale(): Locale {
  return narrow(useLocale())
}
