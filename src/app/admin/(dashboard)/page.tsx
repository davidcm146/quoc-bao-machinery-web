import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRightIcon, FileTextIcon, InboxIcon, MailIcon, TruckIcon } from "lucide-react"

import { LeadStatusPill, LeadTypePill } from "@/components/admin/pill"
import { mockLeads } from "@/features/admin/mock-data"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Tổng quan – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

const stats = [
  {
    label: "Yêu cầu chưa xử lý",
    value: "12",
    note: "+4 hôm nay",
    icon: InboxIcon,
    badgeClass: "bg-[#FDE8E2] text-[#C2410C]",
  },
  {
    label: "Báo giá 7 ngày",
    value: "28",
    note: "↑ 12% so với tuần trước",
    icon: MailIcon,
    badgeClass: "bg-[#EAF6EE] text-[#15803D]",
  },
  {
    label: "Thuê máy 7 ngày",
    value: "9",
    note: "3 máy đang cho thuê",
    icon: TruckIcon,
    badgeClass: "bg-[#FEF3C7] text-[#A16207]",
  },
  {
    label: "Tin đã đăng",
    value: "46",
    note: "Tổng số tin trên website",
    icon: FileTextIcon,
    badgeClass: "bg-[#E3EEFF] text-[#1D4683]",
  },
]

export default function AdminDashboardPage() {
  const latestLeads = mockLeads.slice(0, 5)

  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-dark">Chào [Tên quản trị]</h1>
        <p className="text-sm text-[#4B6354]">
          Hôm nay có <strong className="font-bold text-[#C2410C]">4 yêu cầu mới</strong>. Gọi lại trong giờ
          làm việc để không mất khách.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, badgeClass }) => (
          <div
            key={label}
            className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-4.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#4B6354]">{label}</span>
              <span
                className={`flex size-9.5 shrink-0 items-center justify-center rounded-[10px] ${badgeClass}`}
              >
                <Icon className="size-4.5" aria-hidden />
              </span>
            </div>
            <strong className="text-[32px] leading-none text-brand-dark">{value}</strong>
            <span className="text-xs text-[#4B6354]">{note}</span>
          </div>
        ))}
      </div>

      <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
        <div className="flex items-center justify-between border-b border-[#E1ECE4] p-4.5">
          <h2 className="text-[17px] font-bold text-brand-dark">Yêu cầu mới nhất</h2>
          <Link
            href="/admin/leads"
            className="flex items-center gap-1 text-[13px] font-bold text-primary hover:underline"
          >
            Xem tất cả
            <ArrowRightIcon className="size-3.5" aria-hidden />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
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
              {latestLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-[#EEF4F0] last:border-0 hover:bg-[#F4FAF6]">
                  <td className="px-4 py-3">
                    <strong className="block text-sm font-bold text-brand-dark">{lead.name}</strong>
                    <span className="text-xs text-[#4B6354]">
                      {lead.phone.replace(/(\d{4})\s\d{3}\s(\d{3})/, "$1 *** $2")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <LeadTypePill type={lead.type} />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#3D5446]">{lead.productOfInterest ?? lead.topic}</td>
                  <td className="px-4 py-3">
                    <LeadStatusPill status={lead.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#4B6354]">{lead.createdAtLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
