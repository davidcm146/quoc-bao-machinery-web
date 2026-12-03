import { useTranslations } from "next-intl"

/**
 * Google Maps embed (free `/maps?output=embed` endpoint — no API key, no billing
 * required, unlike the JS Maps SDK). Pins `address` by text search.
 */
export function MapEmbed({ address, className }: { address: string; className?: string }) {
  const t = useTranslations("MapEmbed")
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`

  return (
    <iframe
      src={src}
      title={t("title", { address })}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className}
    />
  )
}
