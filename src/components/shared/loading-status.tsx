"use client"

import { useTranslations } from "next-intl"

/**
 * Screen-reader announcement for a loading placeholder ("Đang tải…" / "Loading…").
 * A client component so `loading.tsx` files, which receive no params, can still
 * read the current locale from the provider in `[locale]/layout.tsx`.
 */
export function LoadingStatus() {
  const t = useTranslations("Common")
  return (
    <span role="status" className="sr-only">
      {t("loading")}
    </span>
  )
}
