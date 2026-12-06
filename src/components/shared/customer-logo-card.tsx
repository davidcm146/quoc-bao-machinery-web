import { ImagePlaceholder } from "@/components/shared/image-placeholder"

/** One card in a customer-logo marquee/grid: logo centered in a fixed-size slot (so a
 * small logo never looks "smaller" than a big one), per design-spec ".plc". */
export function CustomerLogoCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="flex h-30 w-50 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-4.5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_12px_28px_rgba(0,50,97,.12)]">
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- small static logo, no optimization needed
        <img src={logo} alt={name} className="max-h-full max-w-full object-contain" />
      ) : (
        <ImagePlaceholder label={name} className="h-full w-full text-[11px]" />
      )}
    </div>
  )
}
