import { cn } from "@/lib/utils"

/** Repeated section header pattern (design-spec "Trang chủ"): small bold eyebrow,
 * big uppercase navy heading, short gold underline bar, optional lede paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  headingId,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: "center" | "left"
  headingId?: string
  className?: string
}) {
  return (
    <div
      data-reveal
      suppressHydrationWarning
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{eyebrow}</span>
      )}
      <h2
        id={headingId}
        className="text-[1.75rem] leading-tight font-extrabold tracking-tight text-primary uppercase md:text-[2.125rem]"
      >
        {title}
      </h2>
      <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed text-muted-foreground",
            align === "center" ? "max-w-xl" : "max-w-xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
