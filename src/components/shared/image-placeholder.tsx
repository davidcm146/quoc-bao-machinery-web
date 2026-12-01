import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * TEMPORARY visual test: every ImagePlaceholder site-wide renders this one
 * photo by default. Set back to `undefined` to return to the striped
 * placeholder everywhere (or pass an explicit `src` per call site instead).
 */
const TEST_IMAGE_SRC: string | undefined = "/mock/test-machine.jpg"

/**
 * Striped placeholder matching the mockup. Pass `src` to preview a real/mock
 * image in its place (dev-only visual check) — keep the same aspect-ratio
 * className either way to avoid layout shift (CLS). `tone="dark"` is for
 * placeholders sitting on a green/dark section (footer map, PageHeader media).
 */
export function ImagePlaceholder({
  label = "Ảnh",
  tone = "light",
  src = TEST_IMAGE_SRC,
  className,
}: {
  label?: string
  tone?: "light" | "dark"
  src?: string
  className?: string
}) {
  if (src) {
    // Dev-only mock preview (plain <img>, not next/image — swap for next/image with real photos).
    return (
      <div className={cn("overflow-hidden rounded-md", className)}>
        <img src={src} alt={label} className="size-full object-cover" />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center rounded-md text-xs",
        tone === "dark"
          ? "placeholder-stripes-dark text-on-dark-muted"
          : "placeholder-stripes text-muted-foreground",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex items-center gap-1.5 rounded px-2 py-1",
          tone === "dark" ? "bg-black/25" : "bg-background/70"
        )}
      >
        <ImageIcon className="size-3.5" aria-hidden />
        {label}
      </span>
    </div>
  )
}
