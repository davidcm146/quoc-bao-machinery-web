"use client"

import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Star icon-button cell for "Tin hot" (posts list) and "Nổi bật" (products
 * list) — bấm để bật/tắt. Demo-only: flips local state via the parent.
 */
export function StarToggle({
  active,
  onChange,
  title,
}: {
  active: boolean
  onChange: (active: boolean) => void
  title: string
}) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={active}
      onClick={() => onChange(!active)}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg",
        active ? "bg-[#FEF9C3]" : "bg-[#F4F7F5]"
      )}
    >
      <StarIcon
        className={cn("size-4", active ? "fill-[#FACC15] text-[#CA8A04]" : "text-[#9AB0A2]")}
        aria-hidden
      />
    </button>
  )
}
