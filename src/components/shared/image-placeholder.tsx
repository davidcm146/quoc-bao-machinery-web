import Image from "next/image"
import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Striped placeholder matching the mockup. Pass a real `src` (from a product's
 * or article's `images`) to render that photo instead — keep the same
 * aspect-ratio className either way to avoid layout shift (CLS). `tone="dark"`
 * is for placeholders sitting on a navy/dark section (footer map, PageHeader media).
 *
 * Photos go through next/image: resized to the width actually shown, served as
 * AVIF/WebP and lazy-loaded, which keeps pages fast on phones (a ranking factor).
 * `sizes` says how wide the image is on screen, so the browser picks a small file
 * for small slots; `priority` is for the one large image at the top of a page.
 */
export function ImagePlaceholder({
  label = "Ảnh",
  tone = "light",
  src,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  fit = "cover",
  className,
}: {
  label?: string
  tone?: "light" | "dark"
  src?: string | null
  sizes?: string
  priority?: boolean
  /** "contain" for images (like ready-made banners) whose edges must never be cropped. */
  fit?: "cover" | "contain"
  className?: string
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-md", className)}>
        {/* `draggable={false}`: browsers make images draggable by default, which otherwise
            hijacks a mouse drag (e.g. the Hero's swipe gesture) into a native image-drag. */}
        <Image
          src={src}
          alt={label}
          fill
          sizes={sizes}
          // Next 16 replaced `priority`: load the top-of-page image first instead of lazily.
          {...(priority && { loading: "eager" as const, fetchPriority: "high" as const })}
          draggable={false}
          className={cn("object-center", fit === "cover" ? "object-cover" : "object-contain")}
        />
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
