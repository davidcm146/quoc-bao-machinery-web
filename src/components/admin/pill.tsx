import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import {
  LEAD_STATUS_LABEL,
  LEAD_TYPE_LABEL,
  POST_CATEGORY_LABEL,
  POST_STATUS_LABEL,
  PRODUCT_STATUS_LABEL,
  RENTAL_STATUS_LABEL,
  type AdminPostCategory,
  type AdminPostStatus,
  type AdminProductStatus,
  type AdminRentalStatus,
  type LeadStatus,
  type LeadType,
} from "@/features/admin/types"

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

const LEAD_TYPE_CLASS: Record<LeadType, string> = {
  "bao-gia": "bg-[#EAF6EE] text-[#0F6630]",
  "thue-may": "bg-[#FEF3C7] text-[#7A4B00]",
  "lien-he": "bg-[#E3EEFF] text-[#1D4683]",
}

export function LeadTypePill({ type }: { type: LeadType }) {
  return <Pill className={LEAD_TYPE_CLASS[type]}>{LEAD_TYPE_LABEL[type]}</Pill>
}

const LEAD_STATUS_CLASS: Record<LeadStatus, string> = {
  moi: "bg-[#FDE8E2] text-[#9A3412]",
  "da-lien-he": "bg-[#E3EEFF] text-[#1D4683]",
  "da-bao-gia": "bg-[#FEF3C7] text-[#7A4B00]",
  chot: "bg-[#DCFCE7] text-[#166534]",
  huy: "bg-[#EEF1EF] text-[#55625A]",
}

export function LeadStatusPill({ status }: { status: LeadStatus }) {
  return <Pill className={LEAD_STATUS_CLASS[status]}>{LEAD_STATUS_LABEL[status]}</Pill>
}

const LEAD_STATUS_BORDER_CLASS: Record<LeadStatus, string> = {
  moi: "border-[#9A3412]",
  "da-lien-he": "border-[#1D4683]",
  "da-bao-gia": "border-[#7A4B00]",
  chot: "border-[#166534]",
  huy: "border-[#55625A]",
}

/** Same color-by-status mapping, but as selectable radio-pill buttons (design-spec "Trạng thái xử lý"). */
export function leadStatusButtonClass(status: LeadStatus, active: boolean) {
  if (!active) return "border border-[#D3E6D9] bg-white text-[#4B6354]"
  return cn("border-2", LEAD_STATUS_BORDER_CLASS[status], LEAD_STATUS_CLASS[status])
}

const POST_CATEGORY_CLASS: Record<AdminPostCategory, string> = {
  "tin-san-pham": "bg-[#EAF6EE] text-[#0F6630]",
  "tin-du-an": "bg-[#E3EEFF] text-[#1D4683]",
  "tin-su-kien": "bg-[#FEF3C7] text-[#7A4B00]",
}

export function PostCategoryPill({ category }: { category: AdminPostCategory }) {
  return <Pill className={POST_CATEGORY_CLASS[category]}>{POST_CATEGORY_LABEL[category]}</Pill>
}

const POST_STATUS_CLASS: Record<AdminPostStatus, string> = {
  published: "bg-[#DCFCE7] text-[#166534]",
  draft: "bg-[#EEF1EF] text-[#55625A]",
  scheduled: "bg-[#E3EEFF] text-[#1D4683]",
}

export function PostStatusPill({ status }: { status: AdminPostStatus }) {
  return <Pill className={POST_STATUS_CLASS[status]}>{POST_STATUS_LABEL[status]}</Pill>
}

const PRODUCT_STATUS_CLASS: Record<AdminProductStatus, string> = {
  "con-hang": "bg-[#DCFCE7] text-[#166534]",
  "dat-hang": "bg-[#E3EEFF] text-[#1D4683]",
  ngung: "bg-[#EEF1EF] text-[#55625A]",
}

export function ProductStatusPill({ status }: { status: AdminProductStatus }) {
  return <Pill className={PRODUCT_STATUS_CLASS[status]}>{PRODUCT_STATUS_LABEL[status]}</Pill>
}

const RENTAL_STATUS_CLASS: Record<Exclude<AdminRentalStatus, null>, string> = {
  "san-sang": "bg-[#DCFCE7] text-[#166534]",
  "dang-cho-thue": "bg-[#FEF3C7] text-[#7A4B00]",
  "bao-tri": "bg-[#EEF1EF] text-[#55625A]",
}

export function RentalStatusPill({ status }: { status: AdminRentalStatus }) {
  if (!status) return <span className="text-sm text-[#9AB0A2]">—</span>
  return <Pill className={RENTAL_STATUS_CLASS[status]}>{RENTAL_STATUS_LABEL[status]}</Pill>
}
