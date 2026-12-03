import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  const t = useTranslations("Nav")
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} – ${t("home")}`}
      className={cn("flex shrink-0 items-center gap-2", className)}
    >
      {/* TODO(images): swap for next/image once real photos are served from a known-size source. */}
      <img src="/brand/logo.jpg" alt="" aria-hidden className="size-9 shrink-0 rounded-full" />
      <span className="text-lg leading-tight font-bold text-brand-dark md:text-xl">{siteConfig.name}</span>
    </Link>
  )
}
