import Image from "next/image"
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
      {/* The file is 1280px wide; next/image serves a 36px (72px on retina) copy instead. */}
      <Image src="/brand/logo.jpg" alt="" aria-hidden width={36} height={36} className="size-9 shrink-0 rounded-full" />
      <span className="text-lg leading-tight font-bold text-brand-dark md:text-xl">{siteConfig.name}</span>
    </Link>
  )
}
