import { notFound } from "next/navigation"
import type { ReactNode } from "react"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import { routing } from "@/i18n/routing"

/** Both locales are pre-rendered via `generateStaticParams`; block instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

/**
 * Sits between the real root layout (`src/app/layout.tsx`, which owns
 * `<html>`/`<body>` for every route including `/admin`) and the public site
 * shell: validates the `[locale]` segment and makes translations available to
 * every page below.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)

  return <NextIntlClientProvider locale={locale}>{children}</NextIntlClientProvider>
}
