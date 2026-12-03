"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { PhoneIcon } from "lucide-react"
import { toast } from "sonner"

import { LEAD_STATUS_LABEL, LEAD_TYPE_LABEL, LeadStatusPill, LeadTypePill, leadStatusButtonClass } from "@/components/admin/pill"
import { updateCustomerRequestStatusAction } from "@/features/customer-requests/actions"
import type {
  CustomerRequestListItem,
  CustomerRequestStatus,
  CustomerRequestType,
} from "@/features/customer-requests/schema"
import { cn } from "@/lib/utils"

type Props = {
  items: CustomerRequestListItem[]
  total: number
  page: number
  pageSize: number
  typeCounts: Record<string, number>
  currentType?: CustomerRequestType
  currentStatus?: CustomerRequestStatus
  currentSearch: string
}

const TYPE_TABS: CustomerRequestType[] = ["BUY", "RENT"]
const STATUS_OPTIONS: CustomerRequestStatus[] = ["NEW", "CONTACTED", "COMPLETED", "CANCELLED"]

function buildHref(params: {
  type?: string
  status?: string
  search?: string
  page?: number
}) {
  const qs = new URLSearchParams()
  if (params.type) qs.set("type", params.type)
  if (params.status) qs.set("status", params.status)
  if (params.search) qs.set("search", params.search)
  if (params.page && params.page > 1) qs.set("page", String(params.page))
  const query = qs.toString()
  return query ? `/admin/leads?${query}` : "/admin/leads"
}

export function LeadsBoard({
  items,
  total,
  page,
  pageSize,
  typeCounts,
  currentType,
  currentStatus,
  currentSearch,
}: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [selectedId, setSelectedId] = useState(items[0]?.id)
  const selected = items.find((item) => item.id === selectedId) ?? items[0]
  const allCount = Object.values(typeCounts).reduce((sum, n) => sum + n, 0)
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  function changeStatus(id: string, status: CustomerRequestStatus) {
    startTransition(async () => {
      const result = await updateCustomerRequestStatusAction(id, status)
      if (result.ok) {
        toast.success("Đã cập nhật trạng thái")
        router.refresh()
      } else {
        toast.error(result.error)
      }
    })
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Yêu cầu khách hàng</h1>
          <p className="text-sm text-[#4B6354]">Báo giá và thuê máy gửi từ website.</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <section className="min-w-0 flex-[999_1_560px] rounded-[14px] border border-[#E1ECE4] bg-white">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-[#E1ECE4] px-4.5">
            <Link
              href={buildHref({ status: currentStatus, search: currentSearch })}
              role="tab"
              aria-selected={!currentType}
              className={cn(
                "flex items-center gap-1.5 border-b-[3px] px-3 py-3.5 text-sm font-bold whitespace-nowrap",
                !currentType ? "border-primary text-primary" : "border-transparent text-[#4B6354]"
              )}
            >
              Tất cả
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-extrabold",
                  !currentType ? "bg-primary text-white" : "bg-[#EEF4F0] text-[#4B6354]"
                )}
              >
                {allCount}
              </span>
            </Link>
            {TYPE_TABS.map((type) => (
              <Link
                key={type}
                href={buildHref({ type, status: currentStatus, search: currentSearch })}
                role="tab"
                aria-selected={currentType === type}
                className={cn(
                  "flex items-center gap-1.5 border-b-[3px] px-3 py-3.5 text-sm font-bold whitespace-nowrap",
                  currentType === type ? "border-primary text-primary" : "border-transparent text-[#4B6354]"
                )}
              >
                {LEAD_TYPE_LABEL[type]}
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-extrabold",
                    currentType === type ? "bg-primary text-white" : "bg-[#EEF4F0] text-[#4B6354]"
                  )}
                >
                  {typeCounts[type] ?? 0}
                </span>
              </Link>
            ))}
          </div>

          <form action="/admin/leads" method="GET" className="flex flex-wrap gap-2.5 p-3.5">
            {currentType && <input type="hidden" name="type" value={currentType} />}
            <input
              name="search"
              defaultValue={currentSearch}
              type="search"
              placeholder="Tên, số điện thoại, công ty…"
              className="h-10 min-w-60 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
            />
            <select
              name="status"
              defaultValue={currentStatus ?? ""}
              onChange={(e) => router.push(buildHref({ type: currentType, search: currentSearch, status: e.target.value }))}
              className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark"
            >
              <option value="">Trạng thái: Tất cả</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {LEAD_STATUS_LABEL[status]}
                </option>
              ))}
            </select>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                  <th className="px-4 py-3 whitespace-nowrap">Khách hàng</th>
                  <th className="px-4 py-3 whitespace-nowrap">Loại</th>
                  <th className="px-4 py-3 whitespace-nowrap">Nhu cầu</th>
                  <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                  <th className="px-4 py-3 whitespace-nowrap">Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {items.map((lead) => {
                  const isSelected = lead.id === selected?.id
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedId(lead.id)}
                      className={cn(
                        "cursor-pointer border-b border-[#EEF4F0] last:border-0",
                        isSelected ? "bg-[#EAF6EE] shadow-[inset_3px_0_0_#15803D]" : "hover:bg-[#F4FAF6]"
                      )}
                    >
                      <td className="px-4 py-3">
                        <strong className="block text-sm font-bold whitespace-nowrap text-brand-dark">
                          {lead.customerName}
                        </strong>
                        <span className="text-xs whitespace-nowrap text-[#4B6354]">{lead.phone}</span>
                      </td>
                      <td className="px-4 py-3">
                        <LeadTypePill type={lead.type} />
                      </td>
                      <td className="max-w-55 truncate px-4 py-3 text-sm text-[#3D5446]">
                        {lead.productName ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <LeadStatusPill status={lead.status} />
                      </td>
                      <td className="px-4 py-3 text-xs text-[#4B6354]">
                        {lead.requestedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}
                      </td>
                    </tr>
                  )
                })}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-sm text-[#7A9384]">
                      Không có yêu cầu nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E1ECE4] p-4.5 text-sm text-[#4B6354]">
            <span>
              {total === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} / {total}
            </span>
            {totalPages > 1 && (
              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={buildHref({ type: currentType, status: currentStatus, search: currentSearch, page: p })}
                    className={cn(
                      "flex size-8.5 items-center justify-center rounded-lg border text-sm font-semibold",
                      p === page ? "border-primary bg-primary text-white" : "border-[#D3E6D9] text-brand-dark"
                    )}
                  >
                    {p}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {selected && (
          <aside className="flex w-full shrink-0 flex-col gap-4 rounded-[14px] border border-[#E1ECE4] bg-white p-5 lg:w-100">
            <div className="flex items-start justify-between gap-2">
              <LeadTypePill type={selected.type} />
              <span className="text-xs text-[#4B6354]">
                {selected.requestedAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}
              </span>
            </div>
            <h2 className="text-xl font-bold text-brand-dark">{selected.customerName}</h2>
            <a
              href={`tel:${selected.phone.replace(/\s/g, "")}`}
              className="flex h-10.5 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-bold text-white"
            >
              <PhoneIcon className="size-4" aria-hidden />
              {selected.phone}
            </a>

            <div className="grid grid-cols-2 gap-3.5 text-sm">
              <InfoField label="Email" value={selected.email ?? "—"} />
              <InfoField label="Công ty" value={selected.companyName ?? "—"} />
              <InfoField label="Sản phẩm quan tâm" value={selected.productName ?? "—"} />
              <InfoField
                label="Xử lý lúc"
                value={
                  selected.handledAt
                    ? selected.handledAt.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })
                    : "Chưa xử lý"
                }
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#4B6354]">Nội dung</span>
              <p className="rounded-[10px] bg-[#F8FBF9] p-3 text-sm whitespace-pre-line text-[#3D5446]">
                {selected.message ?? "—"}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[#4B6354]">Trạng thái xử lý</span>
              <div role="radiogroup" className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    role="radio"
                    aria-checked={selected.status === status}
                    disabled={isPending}
                    onClick={() => changeStatus(selected.id, status)}
                    className={cn(
                      "h-8.5 rounded-full px-3 text-sm font-bold disabled:opacity-60",
                      leadStatusButtonClass(status, selected.status === status)
                    )}
                  >
                    {LEAD_STATUS_LABEL[status]}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </>
  )
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-[#4B6354]">{label}</span>
      <strong className="text-sm font-semibold text-brand-dark">{value}</strong>
    </div>
  )
}
