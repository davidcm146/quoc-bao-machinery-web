"use client"

import { cn } from "@/lib/utils"

/** Visual on/off switch (design-spec "Cho thuê" on the product edit form). */
export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-[#D3E6D9]"
      )}
    >
      <span
        className={cn(
          // Explicit `left-0`: Safari (unlike Chrome) anchors an absolutely
          // positioned element with no inset to the opposite edge, not 0.
          "absolute top-0.75 left-0 size-4.5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.2)] transition-transform",
          checked ? "translate-x-5" : "translate-x-0.75"
        )}
      />
    </button>
  )
}
