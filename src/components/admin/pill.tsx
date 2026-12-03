import type { ReactNode } from "react"

import type { CustomerRequestStatus, CustomerRequestType } from "@/features/customer-requests/schema"
import type { RentalStatus } from "@/features/products/schema"
import { cn } from "@/lib/utils"

/** Base pill shell shared by every colored status/type tag in the admin. */
export function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-fit items-center rounded-full px-2.5 text-xs font-bold whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  )
}

export const LEAD_TYPE_LABEL: Record<CustomerRequestType, string> = {
  BUY: "Mua / báo giá",
  RENT: "Thuê máy",
}

const LEAD_TYPE_CLASS: Record<CustomerRequestType, string> = {
  BUY: "bg-[#EAF6EE] text-[#0F6630]",
  RENT: "bg-[#FEF3C7] text-[#7A4B00]",
}

export function LeadTypePill({ type }: { type: CustomerRequestType }) {
  return <Pill className={LEAD_TYPE_CLASS[type]}>{LEAD_TYPE_LABEL[type]}</Pill>
}

export const LEAD_STATUS_LABEL: Record<CustomerRequestStatus, string> = {
  NEW: "Mới",
  CONTACTED: "Đã liên hệ",
  COMPLETED: "Hoàn tất",
  CANCELLED: "Đã hủy",
}

const LEAD_STATUS_CLASS: Record<CustomerRequestStatus, string> = {
  NEW: "bg-[#FDE8E2] text-[#9A3412]",
  CONTACTED: "bg-[#E3EEFF] text-[#1D4683]",
  COMPLETED: "bg-[#DCFCE7] text-[#166534]",
  CANCELLED: "bg-[#EEF1EF] text-[#55625A]",
}

export function LeadStatusPill({ status }: { status: CustomerRequestStatus }) {
  return <Pill className={LEAD_STATUS_CLASS[status]}>{LEAD_STATUS_LABEL[status]}</Pill>
}

const LEAD_STATUS_BORDER_CLASS: Record<CustomerRequestStatus, string> = {
  NEW: "border-[#9A3412]",
  CONTACTED: "border-[#1D4683]",
  COMPLETED: "border-[#166534]",
  CANCELLED: "border-[#55625A]",
}

/** Same color-by-status mapping, but as selectable radio-pill buttons (design-spec "Trạng thái xử lý"). */
export function leadStatusButtonClass(status: CustomerRequestStatus, active: boolean) {
  if (!active) return "border border-[#D3E6D9] bg-white text-[#4B6354]"
  return cn("border-2", LEAD_STATUS_BORDER_CLASS[status], LEAD_STATUS_CLASS[status])
}

export const RENTAL_STATUS_LABEL: Record<RentalStatus, string> = {
  AVAILABLE: "Sẵn sàng",
  RENTED: "Đang cho thuê",
  MAINTENANCE: "Bảo trì",
}

const RENTAL_STATUS_CLASS: Record<RentalStatus, string> = {
  AVAILABLE: "bg-[#DCFCE7] text-[#166534]",
  RENTED: "bg-[#FEF3C7] text-[#7A4B00]",
  MAINTENANCE: "bg-[#EEF1EF] text-[#55625A]",
}

export function RentalStatusPill({ status }: { status: RentalStatus | null }) {
  if (!status) return <span className="text-sm text-[#9AB0A2]">—</span>
  return <Pill className={RENTAL_STATUS_CLASS[status]}>{RENTAL_STATUS_LABEL[status]}</Pill>
}
