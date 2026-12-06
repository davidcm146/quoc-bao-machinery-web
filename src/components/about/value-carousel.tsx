"use client"

import { useRef } from "react"
import {
  BadgeCheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HandshakeIcon,
  HardHatIcon,
  LeafIcon,
  type LucideIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"

const VALUE_ICONS: LucideIcon[] = [BadgeCheckIcon, ShieldCheckIcon, HardHatIcon, UsersRoundIcon, HandshakeIcon, LeafIcon]
const VALUE_COUNT = 6

/** design-spec "Về chúng tôi" §5 "Giá trị cốt lõi": a simplified scroll-snap carousel
 * (the mock's version is a JS-animated 4-up slider; horizontal scroll-snap gives the same
 * browsing behavior without re-implementing that animation state machine). */
export function ValueCarousel() {
  const t = useTranslations("AboutPage")
  const trackRef = useRef<HTMLUListElement>(null)
  const values = Array.from({ length: VALUE_COUNT }, (_, i) => ({
    icon: VALUE_ICONS[i],
    title: t(`coreValues.${i}.title`),
    text: t(`coreValues.${i}.text`),
  }))

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label={t("coreValuesPrev")}
        onClick={() => scrollByCard(-1)}
        className="flex size-13 shrink-0 items-center justify-center rounded-full border border-input bg-white shadow-[0_6px_16px_rgba(0,50,97,.08)] max-sm:hidden"
      >
        <ChevronLeftIcon className="size-5.5 text-primary" aria-hidden />
      </button>

      <ul
        ref={trackRef}
        className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pt-17.5 pb-1"
      >
        {values.map(({ icon: Icon, title, text }, index) => (
          <li key={index} className="w-66 shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]">
            <div className="relative flex h-full flex-col items-center gap-3 rounded-2xl bg-[#F1F2F4] px-5.5 pt-20 pb-7 text-center">
              <span className="absolute -top-17.5 flex size-35 items-center justify-center rounded-full bg-white shadow-[0_10px_26px_rgba(0,50,97,.1)]">
                <Icon className="size-16 text-primary" strokeWidth={1.3} aria-hidden />
              </span>
              <h3 className="text-lg font-extrabold tracking-wide text-foreground uppercase">{title}</h3>
              <span aria-hidden className="h-0.75 w-10 rounded-full bg-primary" />
              <p className="text-sm leading-relaxed text-[#3D4854]">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        aria-label={t("coreValuesNext")}
        onClick={() => scrollByCard(1)}
        className="flex size-13 shrink-0 items-center justify-center rounded-full border border-input bg-white shadow-[0_6px_16px_rgba(0,50,97,.08)] max-sm:hidden"
      >
        <ChevronRightIcon className="size-5.5 text-primary" aria-hidden />
      </button>
    </div>
  )
}
