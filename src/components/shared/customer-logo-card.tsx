import { ImagePlaceholder } from "@/components/shared/image-placeholder"

/** One card in a customer-logo marquee/grid: logo centered in a fixed-height slot (so a
 * small logo never looks "smaller" than a big one) with the name anchored at the bottom
 * regardless (used by both the homepage and About page customer strips). */
export function CustomerLogoCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="flex h-56 w-72 shrink-0 flex-col justify-between gap-3 rounded-xl border border-[#E1ECE4] bg-white p-5">
      <div className="flex h-32 items-center justify-center">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- small static logo, no optimization needed
          <img src={logo} alt={name} className="max-h-full max-w-full object-contain" />
        ) : (
          <ImagePlaceholder label="" className="h-full w-full text-[11px]" />
        )}
      </div>
      <span className="text-center text-base font-semibold text-muted-foreground line-clamp-2">{name}</span>
    </div>
  )
}
