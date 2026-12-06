"use client"

import { Fragment, useState } from "react"
import { useLocale, useTranslations } from "next-intl"

import { usePathname, useRouter } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { cn } from "@/lib/utils"
import type { Locale } from "@/types/i18n"

const FLAG_BY_LOCALE: Record<Locale, string> = { vi: "🇻🇳", en: "🇬🇧" }
/** design-spec "Header" top bar: small rectangle flag swatch (not the emoji flag). */
const FLAG_SWATCH_BY_LOCALE: Record<Locale, string> = { vi: "bg-[#DA251D]", en: "bg-[#1E3A8A]" }

/**
 * Switches between `/` (vi) and `/en/...`. Product, category and article URLs
 * carry a per-locale slug, so this can't just swap the `/en` prefix and keep
 * the same path — `/api/locale-alternate` resolves the translated slug (or a
 * fallback listing page when the entity has no page in the target locale)
 * before navigating.
 */
export function LanguageSwitcher({
  className,
  variant = "default",
}: {
  className?: string
  variant?: "default" | "topbar"
}) {
  const t = useTranslations("Common")
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [pending, setPending] = useState<Locale | null>(null)

  async function switchTo(candidate: Locale) {
    if (candidate === locale) return
    setPending(candidate)
    try {
      const res = await fetch(
        `/api/locale-alternate?path=${encodeURIComponent(pathname)}&from=${locale}&to=${candidate}`
      )
      const data: { path: string | null; fallback?: string } = await res.json()
      router.replace(data.path ?? data.fallback ?? pathname, { locale: candidate })
    } catch {
      // Fixed pages (and anything the lookup can't reach) use the same path in both locales.
      router.replace(pathname, { locale: candidate })
    } finally {
      setPending(null)
    }
  }

  if (variant === "topbar") {
    return (
      <div className={cn("flex items-center gap-2", className)} role="group" aria-label="Ngôn ngữ / Language">
        {routing.locales.map((candidate, index) => {
          const active = candidate === locale
          return (
            <Fragment key={candidate}>
              {index > 0 && (
                <span aria-hidden className="text-white/40">
                  |
                </span>
              )}
              <button
                type="button"
                title={t(`languageSwitcher.${candidate}`)}
                aria-label={t(`languageSwitcher.${candidate}`)}
                aria-current={active ? "true" : undefined}
                disabled={pending !== null}
                onClick={() => switchTo(candidate)}
                className={cn(
                  "flex items-center gap-1.5 font-bold uppercase disabled:opacity-60",
                  active ? "text-white" : "text-on-dark-muted hover:text-white"
                )}
              >
                <span aria-hidden className={cn("h-3.5 w-5 rounded-[2px]", FLAG_SWATCH_BY_LOCALE[candidate])} />
                {candidate}
              </button>
            </Fragment>
          )
        })}
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-1", className)} role="group" aria-label="Ngôn ngữ / Language">
      {routing.locales.map((candidate) => {
        const active = candidate === locale
        return (
          <button
            key={candidate}
            type="button"
            title={t(`languageSwitcher.${candidate}`)}
            aria-label={t(`languageSwitcher.${candidate}`)}
            aria-current={active ? "true" : undefined}
            disabled={pending !== null}
            onClick={() => switchTo(candidate)}
            className={cn(
              "rounded px-1 py-0.5 text-base leading-none disabled:opacity-60",
              active ? "opacity-100" : "opacity-50 grayscale hover:opacity-80 hover:grayscale-0"
            )}
          >
            <span aria-hidden>{FLAG_BY_LOCALE[candidate]}</span>
          </button>
        )
      })}
    </div>
  )
}
