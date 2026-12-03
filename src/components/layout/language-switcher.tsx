"use client"

import { useState } from "react"
import { useLocale, useTranslations } from "next-intl"

import { usePathname, useRouter } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { cn } from "@/lib/utils"
import type { Locale } from "@/types/i18n"

/**
 * Switches between `/` (vi) and `/en/...`. Product, category and article URLs
 * carry a per-locale slug, so this can't just swap the `/en` prefix and keep
 * the same path — `/api/locale-alternate` resolves the translated slug (or a
 * fallback listing page when the entity has no page in the target locale)
 * before navigating.
 */
export function LanguageSwitcher({
  className,
  variant = "dark",
}: {
  className?: string
  /** "dark" = sits on a dark bar (top-bar); "light" = sits on a white panel (mobile drawer). */
  variant?: "dark" | "light"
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

  return (
    <div className={cn("flex items-center gap-1", className)} role="group" aria-label="Ngôn ngữ / Language">
      {routing.locales.map((candidate) => {
        const active = candidate === locale
        return (
          <button
            key={candidate}
            type="button"
            title={t(`languageSwitcher.${candidate}`)}
            aria-current={active ? "true" : undefined}
            disabled={pending !== null}
            onClick={() => switchTo(candidate)}
            className={cn(
              "rounded px-1.5 py-0.5 text-xs font-extrabold uppercase disabled:opacity-60",
              variant === "dark" &&
                (active ? "bg-white/20 text-white" : "text-on-dark-muted hover:text-white"),
              variant === "light" &&
                (active ? "bg-accent text-primary" : "text-muted-foreground hover:text-brand-dark")
            )}
          >
            {candidate}
          </button>
        )
      })}
    </div>
  )
}
