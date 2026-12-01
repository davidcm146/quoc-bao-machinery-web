"use client"

import { useMemo, useState } from "react"
import { DownloadIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"
import { toast } from "sonner"

import { LeadStatusPill, LeadTypePill, leadStatusButtonClass } from "@/components/admin/pill"
import { mockLeads } from "@/features/admin/mock-data"
import { LEAD_STATUS_LABEL, type LeadStatus, type LeadType } from "@/features/admin/types"
import { cn } from "@/lib/utils"

const TABS: { value: LeadType | "all"; label: string; count: number }[] = [
  { value: "all", label: "Tất cả", count: 128 },
  { value: "bao-gia", label: "Báo giá", count: 74 },
  { value: "thue-may", label: "Thuê máy", count: 31 },
  { value: "lien-he", label: "Liên hệ", count: 23 },
]

const STATUS_OPTIONS: { value: LeadStatus | "all"; label: string }[] = [
  { value: "all", label: "Tất cả" },
  ...(Object.entries(LEAD_STATUS_LABEL) as [LeadStatus, string][]).map(([value, label]) => ({
    value,
    label,
  })),
]

export function LeadsBoard() {
  const [tab, setTab] = useState<LeadType | "all">("all")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all")
  const [selectedId, setSelectedId] = useState(mockLeads[0].id)
  const [note, setNote] = useState("")
  const [statusById, setStatusById] = useState<Record<string, LeadStatus>>({})

  const filtered = useMemo(() => {
    return mockLeads.filter((lead) => {
      if (tab !== "all" && lead.type !== tab) return false
      const status = statusById[lead.id] ?? lead.status
      if (statusFilter !== "all" && status !== statusFilter) return false
      if (search.trim()) {
        const q = search.trim().toLowerCase()
        const haystack = `${lead.name} ${lead.phone} ${lead.company ?? ""}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [tab, statusFilter, search, statusById])

  const selected = mockLeads.find((lead) => lead.id === selectedId) ?? filtered[0] ?? mockLeads[0]
  const selectedStatus = statusById[selected.id] ?? selected.status

  function exportCsv() {
    toast.info("Đang xuất CSV", {
      description: "Giao diện demo – endpoint /api/leads/export sẽ xuất theo bộ lọc đang chọn.",
    })
  }

  function saveNote() {
    toast.success("Đã lưu thay đổi", { description: "Giao diện demo – chưa kết nối máy chủ." })
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Yêu cầu khách hàng</h1>
          <p className="text-sm text-[#4B6354]">
            Báo giá, thuê máy và liên hệ gửi từ website. Có email thông báo cho mỗi yêu cầu mới.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] border border-[#D3E6D9] bg-white px-3.5 text-sm font-semibold text-brand-dark"
        >
          <DownloadIcon className="size-4" aria-hidden />
          Xuất CSV
        </button>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <section className="min-w-0 flex-[999_1_560px] rounded-[14px] border border-[#E1ECE4] bg-white">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-[#E1ECE4] px-4.5">
            {TABS.map((t) => (
              <button
                key={t.value}
                type="button"
                role="tab"
                aria-selected={tab === t.value}
                onClick={() => setTab(t.value)}
                className={cn(
                  "flex items-center gap-1.5 border-b-[3px] px-3 py-3.5 text-sm font-bold whitespace-nowrap",
                  tab === t.value ? "border-primary text-primary" : "border-transparent text-[#4B6354]"
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-extrabold",
                    tab === t.value ? "bg-primary text-white" : "bg-[#EEF4F0] text-[#4B6354]"
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 p-3.5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="Tên, số điện thoại, công ty…"
              className="h-10 min-w-60 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "all")}
              className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark"
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label === "Tất cả" ? "Trạng thái: Tất cả" : o.label}
                </option>
              ))}
            </select>
            <select className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark">
              <option>7 ngày qua</option>
              <option>30 ngày qua</option>
              <option>Tháng này</option>
              <option>Tùy chọn…</option>
            </select>
            <select className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark">
              <option>Nguồn: Tất cả</option>
              <option>Google Ads</option>
              <option>Tự nhiên</option>
              <option>Zalo</option>
              <option>Facebook</option>
              <option>Trực tiếp</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                  <th className="px-4 py-3 whitespace-nowrap">Khách hàng</th>
                  <th className="px-4 py-3 whitespace-nowrap">Loại</th>
                  <th className="px-4 py-3 whitespace-nowrap">Nhu cầu</th>
                  <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                  <th className="px-4 py-3 whitespace-nowrap">Nguồn</th>
                  <th className="px-4 py-3 whitespace-nowrap">Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => {
                  const status = statusById[lead.id] ?? lead.status
                  const isSelected = lead.id === selected.id
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedId(lead.id)}
                      className={cn(
                        "cursor-pointer border-b border-[#EEF4F0] last:border-0",
                        isSelected
                          ? "bg-[#EAF6EE] shadow-[inset_3px_0_0_#15803D]"
                          : "hover:bg-[#F4FAF6]"
                      )}
                    >
                      <td className="px-4 py-3">
                        <strong className="block text-sm font-bold whitespace-nowrap text-brand-dark">
                          {lead.name}
                        </strong>
                        <span className="text-xs whitespace-nowrap text-[#4B6354]">{lead.phone}</span>
                      </td>
                      <td className="px-4 py-3">
                        <LeadTypePill type={lead.type} />
                      </td>
                      <td className="max-w-55 truncate px-4 py-3 text-sm text-[#3D5446]">
                        {lead.productOfInterest ?? lead.topic ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <LeadStatusPill status={status} />
                      </td>
                      <td className="px-4 py-3 text-xs text-[#4B6354]">{lead.source}</td>
                      <td className="px-4 py-3 text-xs text-[#4B6354]">{lead.createdAtLabel}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E1ECE4] p-4.5 text-sm text-[#4B6354]">
            <span>Hiển thị 1–{filtered.length} / 128</span>
            <div className="flex gap-1.5">
              <button className="flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]">
                ‹
              </button>
              <button className="flex size-8.5 items-center justify-center rounded-lg bg-primary font-bold text-white">
                1
              </button>
              <button className="flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]">
                2
              </button>
              <button className="flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]">
                ›
              </button>
            </div>
          </div>
        </section>

        <aside className="flex w-full shrink-0 flex-col gap-4 rounded-[14px] border border-[#E1ECE4] bg-white p-5 lg:w-100">
          <div className="flex items-start justify-between gap-2">
            <LeadTypePill type={selected.type} />
            <span className="text-xs text-[#4B6354]">{selected.createdAtLabel}</span>
          </div>
          <h2 className="text-xl font-bold text-brand-dark">{selected.name}</h2>
          <div className="flex gap-2.5">
            <a
              href={`tel:${selected.phone.replace(/\s/g, "")}`}
              className="flex h-10.5 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-primary text-sm font-bold text-white"
            >
              <PhoneIcon className="size-4" aria-hidden />
              {selected.phone}
            </a>
            <a
              href="#"
              className="flex h-10.5 w-21 shrink-0 items-center justify-center rounded-[10px] bg-[#0068FF] text-white"
              aria-label="Chat Zalo"
            >
              <MessageCircleIcon className="size-4" aria-hidden />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-sm">
            <InfoField label="Email" value={selected.email ?? "—"} />
            <InfoField label="Công ty" value={selected.company ?? "—"} />
            <InfoField label="Chủ đề" value={selected.topic ?? "—"} />
            <InfoField label="Sản phẩm quan tâm" value={selected.productOfInterest ?? "—"} />
            {selected.rental && (
              <>
                <InfoField label="Loại máy thuê" value={selected.rental.machineType} />
                <InfoField label="Ngày bắt đầu" value={selected.rental.startDate} />
                <InfoField label="Thời gian thuê" value={selected.rental.duration} />
                <InfoField label="Địa điểm" value={selected.rental.location} />
              </>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#4B6354]">Nội dung</span>
            <p className="rounded-[10px] bg-[#F8FBF9] p-3 text-sm text-[#3D5446]">{selected.message}</p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#4B6354]">Trạng thái xử lý</span>
            <div role="radiogroup" className="flex flex-wrap gap-2">
              {(Object.entries(LEAD_STATUS_LABEL) as [LeadStatus, string][]).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selectedStatus === value}
                  onClick={() => setStatusById((prev) => ({ ...prev, [selected.id]: value }))}
                  className={cn(
                    "h-8.5 rounded-full px-3 text-sm font-bold",
                    leadStatusButtonClass(value, selectedStatus === value)
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#4B6354]">Ghi chú nội bộ</span>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: đã gọi, hẹn gửi báo giá thứ Hai…"
              className="rounded-[10px] border border-[#D3E6D9] p-2.5 text-sm outline-none focus-visible:border-primary"
            />
          </label>
          <button
            type="button"
            onClick={saveNote}
            className="h-10.5 rounded-[10px] bg-primary text-sm font-bold text-white"
          >
            Lưu thay đổi
          </button>

          <div className="flex flex-col gap-1 rounded-[10px] bg-[#F8FBF9] p-3.5 text-xs text-[#4B6354]">
            <p>
              <strong className="font-bold text-brand-dark">Trang gửi:</strong> {selected.sourceUrl}
            </p>
            <p>
              <strong className="font-bold text-brand-dark">Nguồn (UTM):</strong> {selected.utm}
            </p>
            <p className="flex items-center gap-1.5 text-[#166534]">
              ✓ Đã đồng ý xử lý dữ liệu lúc {selected.consentAtLabel}
            </p>
          </div>
        </aside>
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
