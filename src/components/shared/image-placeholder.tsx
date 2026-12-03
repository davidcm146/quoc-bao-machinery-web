import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Striped placeholder matching the mockup. Pass a real `src` (from a product's
 * or article's `images`) to render that photo instead — keep the same
 * aspect-ratio className either way to avoid layout shift (CLS). `tone="dark"`
 * is for placeholders sitting on a green/dark section (footer map, PageHeader media).
 */
export function ImagePlaceholder({
  label = "Ảnh",
  tone = "light",
  src,
  className,
}: {
  label?: string
  tone?: "light" | "dark"
  src?: string | null
  className?: string
}) {
  if (src) {
    // TODO(images): swap for next/image once real photos are served from a known-size source (next.config.ts `images.domains`).
    return (
      <div className={cn("overflow-hidden rounded-md", className)}>
        {/* `draggable={false}`: browsers make `<img>` draggable by default, which otherwise
            hijacks a mouse drag (e.g. the Hero's swipe gesture) into a native image-drag. */}
        <img src={src} alt={label} draggable={false} className="size-full object-cover object-center" />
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
