import { cn } from "@/lib/utils"

/**
 * 2-column key/value table (design-spec "SpecTable" / "Điều kiện thuê"):
 * dark header row, zebra label column, scrolls horizontally on mobile.
 */
export function SpecTable({
  rows,
  header,
  className,
  stackOnMobile = false,
}: {
  rows: { label: string; value: string }[]
  /** Column headings ("Thông số" / "Giá trị"). Omit for a header-less table. */
  header?: { label: string; value: string }
  className?: string
  /** Render as a label-over-value `<dl>` below `sm`, matching "Điều kiện thuê" on mobile. */
  stackOnMobile?: boolean
}) {
  return (
    <>
      {stackOnMobile && (
        <dl className={cn("flex flex-col divide-y rounded-lg border sm:hidden", className)}>
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-0.5 bg-surface px-4 py-3">
              <dt className="text-xs font-semibold text-brand-dark">{row.label}</dt>
              <dd className="text-sm text-muted-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className={cn("overflow-x-auto rounded-lg border", stackOnMobile && "hidden sm:block", className)}>
        <table className="w-full border-collapse text-sm">
          {header && (
            <thead>
              <tr className="bg-brand-dark text-brand-dark-foreground">
                <th className="px-4 py-3 text-left font-semibold">{header.label}</th>
                <th className="px-4 py-3 text-left font-semibold">{header.value}</th>
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t">
                <th
                  scope="row"
                  className="w-2/5 bg-surface px-4 py-3 text-left font-semibold text-brand-dark"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
