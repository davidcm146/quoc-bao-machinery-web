import Link from "next/link"
import { ArrowLeftIcon, CheckIcon, ExternalLinkIcon, Trash2Icon } from "lucide-react"

import { Spinner } from "@/components/ui/spinner"

/** Header for an Admin edit form. The save button is `type="submit"`, so it
 * must be rendered inside the form's `<form>` element. */
export function EditHeader({
  backHref,
  title,
  meta,
  statusLine,
  previewHref,
  saving,
  saveLabel = "Lưu",
  onDelete,
  deleting,
}: {
  backHref: string
  title: string
  meta?: string
  statusLine: string
  /** Link to the live page, shown only once the record exists. */
  previewHref?: string
  saving?: boolean
  saveLabel?: string
  /** Shown only once the record exists (mode "edit"); the caller confirms before calling this. */
  onDelete?: () => void
  deleting?: boolean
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
        {previewHref && (
          <a
            href={previewHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10.5 items-center gap-1.5 rounded-[10px] border border-[#D3E6D9] bg-white px-3.5 text-sm font-semibold text-brand-dark"
          >
            <ExternalLinkIcon className="size-4" aria-hidden />
            Xem trên website
          </a>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            className="flex h-10.5 items-center gap-1.5 rounded-[10px] border border-destructive/30 bg-white px-3.5 text-sm font-bold text-destructive disabled:opacity-60"
          >
            {deleting ? <Spinner aria-hidden /> : <Trash2Icon className="size-4" aria-hidden />}
            {deleting ? "Đang xóa…" : "Xóa"}
          </button>
        )}
        <button
          type="submit"
          disabled={saving}
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] bg-primary px-3.5 text-sm font-bold text-white disabled:opacity-60"
        >
          {saving ? <Spinner aria-hidden /> : <CheckIcon className="size-4" aria-hidden />}
          {saving ? "Đang lưu…" : saveLabel}
        </button>
      </div>
    </div>
  )
}
