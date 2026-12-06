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
      className={cn("flex shrink-0 items-center", className)}
    >
      <Image
        src="/brand/site/logo-wordmark.jpg"
        alt={siteConfig.legalName}
        width={192}
        height={64}
        priority
        className="h-12 w-auto shrink-0 object-contain md:h-16"
      />
    </Link>
  )
}
