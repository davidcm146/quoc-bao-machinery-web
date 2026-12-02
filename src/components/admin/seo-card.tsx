"use client"

import { useState } from "react"

/** "SEO" tab/card shared by PostEdit and ProductEdit tab 5 (design-spec §4/§5). */
export function SeoCard({
  breadcrumbPath,
  defaultTitle,
  defaultDescription,
}: {
  breadcrumbPath: string
  defaultTitle: string
  defaultDescription: string
}) {
  const [title, setTitle] = useState(defaultTitle)
  const [description, setDescription] = useState(defaultDescription)

  return (
    <div className="flex flex-col gap-4 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
      <h2 className="text-[17px] font-bold text-brand-dark">SEO</h2>

      <label className="flex flex-col gap-1.5">
        <span className="flex items-center justify-between text-[13px] font-bold text-brand-dark">
          Tiêu đề SEO
          <span className={title.length <= 60 ? "font-normal text-[#15803D]" : "font-normal text-[#C2410C]"}>
            {title.length}/60 ký tự
          </span>
        </span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="h-10.5 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="flex items-center justify-between text-[13px] font-bold text-brand-dark">
          Mô tả SEO
          <span
            className={
              description.length <= 160 ? "font-normal text-[#15803D]" : "font-normal text-[#C2410C]"
            }
          >
            {description.length}/160 ký tự
          </span>
        </span>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-[10px] border border-[#D3E6D9] p-3 text-sm outline-none focus-visible:border-primary"
        />
      </label>

      <div className="flex flex-col gap-1 rounded-[10px] border border-[#E1ECE4] p-3.5">
        <p className="text-[11px] font-bold text-[#4B6354] uppercase">Xem trước trên Google</p>
        <p className="text-xs text-[#4B6354]">{breadcrumbPath}</p>
        <p className="truncate text-base text-[#1A0DAB]">{title}</p>
        <p className="line-clamp-2 text-[13px] text-[#4D5156]">{description}</p>
      </div>
    </div>
  )
}
