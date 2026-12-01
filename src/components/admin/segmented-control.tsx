"use client"

import { cn } from "@/lib/utils"

/** Pill-track segmented control (design-spec "Trạng thái cho thuê"). */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; activeTextClassName?: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="flex gap-1 rounded-[10px] bg-[#EEF4F0] p-1">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-9 flex-1 rounded-lg text-sm font-semibold transition-colors",
              active
                ? cn("bg-white shadow-[0_1px_3px_rgba(0,0,0,.12)]", option.activeTextClassName)
                : "text-[#4B6354]"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
