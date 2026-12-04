import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/*
 * Placeholders for the Admin `loading.tsx` files. Admin pages read live data on
 * every request, so without these a click on a menu item, tab or page number
 * shows nothing until the server answers. The sidebar and header stay; only the
 * page area is replaced.
 */

// Blocks that sit straight on the grey Admin background need a darker tint
// than the default, which is only visible on the white cards.
const ON_PAGE = "bg-[#E1ECE4]"

function LoadingLabel() {
  return (
    <span role="status" className="sr-only">
      Đang tải…
    </span>
  )
}

/** Title + filter bar + table: products, posts, leads, search, dashboard. */
export function AdminListSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div aria-busy className="flex flex-col gap-6">
      <LoadingLabel />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-2">
          <Skeleton className={cn("h-7 w-44", ON_PAGE)} />
          <Skeleton className={cn("h-4 w-28", ON_PAGE)} />
        </div>
        <Skeleton className={cn("h-10.5 w-36 rounded-[10px]", ON_PAGE)} />
      </div>

      <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1ECE4] p-3.5">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-8.5 w-24 rounded-full" />
            ))}
          </div>
          <Skeleton className="h-9 w-60 rounded-[10px]" />
        </div>
        <div className="divide-y divide-[#EEF4F0]">
          {Array.from({ length: rows }, (_, index) => (
            <div key={index} className="flex items-center gap-4 px-4 py-3">
              <Skeleton className="size-11 shrink-0 rounded-lg" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/4" />
              </div>
              <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
              <Skeleton className="hidden h-4 w-24 md:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Edit header + tabbed main card + side column: product and post edit pages. */
export function AdminEditSkeleton() {
  return (
    <div aria-busy className="flex flex-col">
      <LoadingLabel />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Skeleton className={cn("size-10 rounded-[10px]", ON_PAGE)} />
          <div className="flex flex-col gap-2">
            <Skeleton className={cn("h-6 w-64", ON_PAGE)} />
            <Skeleton className={cn("h-3 w-40", ON_PAGE)} />
          </div>
        </div>
        <div className="flex gap-2.5">
          <Skeleton className={cn("h-10.5 w-24 rounded-[10px]", ON_PAGE)} />
          <Skeleton className={cn("h-10.5 w-32 rounded-[10px]", ON_PAGE)} />
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
          <div className="flex gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-5 w-20" />
            ))}
          </div>
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full rounded-[10px]" />
            </div>
          ))}
          <Skeleton className="h-40 w-full rounded-[10px]" />
        </div>
        <div className="flex flex-col gap-5">
          {[4, 2].map((lines, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5"
            >
              <Skeleton className="h-5 w-32" />
              {Array.from({ length: lines }, (_, line) => (
                <Skeleton key={line} className="h-4 w-full" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
