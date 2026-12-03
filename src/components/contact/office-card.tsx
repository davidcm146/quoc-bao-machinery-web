"use client"

import { useState } from "react"
import { ClockIcon, MapPinIcon, NavigationIcon, PhoneIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type Office = {
  tab: string
  address: string
  hours: string
  phone: string
  directionsHref: string
}

/** White floating card over the map (design-spec "Liên hệ" §5): office tabs. */
export function OfficeCard() {
  const t = useTranslations("OfficeCard")
  /** TODO: replace with `SiteSettings.offices[]` from Payload. Single real location from the company profile. */
  const offices: Office[] = [
    {
      tab: t("mainOfficeTab"),
      address: siteConfig.contact.address,
      hours: siteConfig.contact.workingHours,
      phone: siteConfig.contact.hotline,
      directionsHref: siteConfig.contact.mapsDirectionsHref,
    },
  ]
  const [active, setActive] = useState(0)
  const office = offices[active]

  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl border bg-card p-6 shadow-[0_18px_44px_rgba(15,61,35,.14)]">
      <h2 className="flex items-center gap-2.5 text-lg font-bold">
        <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
        {t("title")}
      </h2>
      {offices.length > 1 && (
        <div className="flex gap-2">
          {offices.map((o, index) => (
            <button
              key={o.tab}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap",
                index === active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:border-primary"
              )}
            >
              {o.tab}
            </button>
          ))}
        </div>
      )}
      <p className="-mb-1 text-base font-bold text-brand-dark">{office.tab}</p>
      <ul className="flex flex-col gap-2.5 text-sm">
        <li className="flex items-start gap-2.5">
          <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {office.address}
        </li>
        <li className="flex items-center gap-2.5">
          <PhoneIcon className="size-4 shrink-0 text-primary" aria-hidden />
          {office.phone}
        </li>
        <li className="flex items-center gap-2.5">
          <ClockIcon className="size-4 shrink-0 text-primary" aria-hidden />
          {office.hours}
        </li>
      </ul>
      <div className="flex gap-2.5">
        <Button asChild className="h-11 flex-1">
          <a href={office.directionsHref} target="_blank" rel="noopener noreferrer">
            <NavigationIcon data-icon="inline-start" />
            {t("directions")}
          </a>
        </Button>
      </div>
    </div>
  )
}
