"use client"

import { SearchIcon, XIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"

import { HeaderSearch } from "@/components/layout/header-search"

/** Desktop header search icon: expands into the same inline search form used on
 * mobile instead of navigating straight to /tim-kiem with nothing typed yet. */
export function HeaderSearchToggle() {
  const t = useTranslations("HeaderSearch")
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={t("submit")}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-input text-primary"
      >
        {open ? <XIcon className="size-4.5" aria-hidden /> : <SearchIcon className="size-4.5" aria-hidden />}
      </button>

      {open && (
        <div className="absolute top-full right-0 z-50 mt-2 w-80">
          <HeaderSearch autoFocus />
        </div>
      )}
    </div>
  )
}
