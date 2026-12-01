import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/**
 * Not a real column yet: `customer_requests` only records a rent/buy request,
 * not which specific machines are currently available to rent. Demo-only
 * until the backend tracks rental inventory.
 */
export type RentalStatus = "available" | "rented" | "maintenance"

export type RentalMachine = {
  slug: string
  categorySlug: string
  name: string
  keySpec: { label: string; value: string; unit?: string } | null
  minRentalDays: string
  status: RentalStatus
}

export const RENTAL_STATUS_LABEL: Record<RentalStatus, string> = {
  available: "Sẵn sàng",
  rented: "Đang cho thuê",
  maintenance: "Bảo trì",
}

const STATUS_BADGE_CLASS: Record<RentalStatus, string> = {
  available: "bg-primary text-primary-foreground",
  rented: "bg-muted-foreground text-background",
  maintenance: "bg-gold text-gold-foreground",
}

export function RentalCard({ machine }: { machine: RentalMachine }) {
  const { name, keySpec, minRentalDays, status } = machine
  const href = routes.product(machine.categorySlug, machine.slug)
  const available = status === "available"

  return (
    <article className="group relative flex h-full gap-3 rounded-lg border bg-card p-3 transition-shadow hover:shadow-md sm:flex-col sm:gap-2">
      <div className="relative w-28 shrink-0 sm:w-full">
        <ImagePlaceholder label="Ảnh máy" className="aspect-[4/3] w-full" />
        <span
          className={cn(
            "absolute top-2 left-2 rounded-md px-2 py-1 text-xs font-bold",
            STATUS_BADGE_CLASS[status]
          )}
        >
          {RENTAL_STATUS_LABEL[status]}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:contents">
        <h3 className="line-clamp-2 text-sm font-bold md:text-base">
          <Link href={href} className="group-hover:text-primary after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        {keySpec && (
          <p className="text-xs text-muted-foreground">
            {keySpec.label}: {keySpec.value}
            {keySpec.unit && ` ${keySpec.unit}`}
          </p>
        )}
        <p className="text-xs text-muted-foreground">Thuê tối thiểu: {minRentalDays}</p>
        <p className="font-bold text-primary">Giá thuê: Liên hệ</p>
        <Button
          asChild
          variant={available ? "default" : "secondary"}
          className="relative z-10 mt-auto w-full font-semibold"
        >
          <Link href={`${routes.rental()}#yeu-cau-thue`}>
            {available ? "Yêu cầu thuê" : status === "rented" ? "Đăng ký chờ máy" : "Hỏi thời gian sẵn sàng"}
          </Link>
        </Button>
      </div>
    </article>
  )
}
