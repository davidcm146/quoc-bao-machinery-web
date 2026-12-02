"use client"

import Link from "next/link"
import { ArrowLeftIcon, CheckIcon, EyeIcon } from "lucide-react"
import { toast } from "sonner"

export function EditHeader({
  backHref,
  title,
  meta,
  statusLine,
}: {
  backHref: string
  title: string
  meta?: string
  statusLine: string
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <Link
          href={backHref}
          aria-label="Quay lại"
          className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#D3E6D9] bg-white"
        >
          <ArrowLeftIcon className="size-4.5 text-brand-dark" aria-hidden />
        </Link>
        <div className="flex flex-col gap-1">
          <h1 className="text-[22px] font-bold text-brand-dark">{title}</h1>
          {meta && <p className="text-xs text-[#4B6354]">{meta}</p>}
          <p className="text-xs text-[#4B6354]">{statusLine}</p>
        </div>
      </div>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => toast.info("Xem trước", { description: "Giao diện demo – mở preview trang thật." })}
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] border border-[#D3E6D9] bg-white px-3.5 text-sm font-semibold text-brand-dark"
        >
          <EyeIcon className="size-4" aria-hidden />
          Xem trước
        </button>
        <button
          type="button"
          onClick={() => toast.success("Đã lưu nháp")}
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] border border-[#D3E6D9] bg-white px-3.5 text-sm font-semibold text-brand-dark"
        >
          Lưu nháp
        </button>
        <button
          type="button"
          onClick={() =>
            toast.success("Đã xuất bản", { description: "Giao diện demo – chưa kết nối máy chủ." })
          }
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] bg-primary px-3.5 text-sm font-bold text-white"
        >
          <CheckIcon className="size-4" aria-hidden />
          Xuất bản
        </button>
      </div>
    </div>
  )
}
