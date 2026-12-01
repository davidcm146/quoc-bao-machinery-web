import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Page-number row. `basePath` may already carry its own query string (e.g. an
 * active filter); `page=n` is appended with `&` in that case, `?` otherwise.
 */
export function Pagination({
  basePath,
  totalPages,
  currentPage = 1,
}: {
  basePath: string
  totalPages: number
  currentPage?: number
}) {
  if (totalPages <= 1) return null

  const pageHref = (page: number) =>
    page === 1 ? basePath : `${basePath}${basePath.includes("?") ? "&" : "?"}page=${page}`

  return (
    <nav aria-label="Phân trang" className="flex justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={pageHref(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={cn(
            "flex size-10 items-center justify-center rounded-lg border text-sm font-semibold",
            page === currentPage
              ? "border-primary bg-primary text-primary-foreground"
              : "hover:border-primary"
          )}
        >
          {page}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={pageHref(currentPage + 1)}
          aria-label="Trang sau"
          className="flex size-10 items-center justify-center rounded-lg border hover:border-primary"
        >
          <ChevronRightIcon className="size-4" aria-hidden />
        </Link>
      )}
    </nav>
  )
}
