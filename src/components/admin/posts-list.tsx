"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { PencilIcon, PlusIcon } from "lucide-react"

import { StarToggle } from "@/components/admin/star-toggle"
import { PostCategoryPill, PostStatusPill } from "@/components/admin/pill"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { mockAdminPosts } from "@/features/admin/mock-data"
import { POST_CATEGORY_LABEL, type AdminPostCategory, type AdminPostStatus } from "@/features/admin/types"
import { cn } from "@/lib/utils"

const STATUS_TABS: { value: AdminPostStatus | "all"; label: string; count: number }[] = [
  { value: "all", label: "Tất cả", count: 48 },
  { value: "published", label: "Đã đăng", count: 44 },
  { value: "draft", label: "Nháp", count: 3 },
  { value: "scheduled", label: "Hẹn giờ", count: 1 },
]

export function PostsList() {
  const [statusTab, setStatusTab] = useState<AdminPostStatus | "all">("all")
  const [category, setCategory] = useState<AdminPostCategory | "all">("all")
  const [hotById, setHotById] = useState<Record<string, boolean>>({})

  const rows = useMemo(() => {
    return mockAdminPosts.filter((post) => {
      if (statusTab !== "all" && post.status !== statusTab) return false
      if (category !== "all" && post.category !== category) return false
      return true
    })
  }, [statusTab, category])

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Tin tức</h1>
          <p className="text-sm text-[#4B6354]">
            Tin sản phẩm, sự kiện, dự án. Bấm ★ để đánh dấu tin hot (hiện ở cột Tin hot trên website).
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="flex h-10.5 items-center gap-1.5 rounded-[10px] bg-primary px-4 text-sm font-bold text-white"
        >
          <PlusIcon className="size-4" aria-hidden />
          Đăng tin mới
        </Link>
      </div>

      <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E1ECE4] p-3.5">
          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setStatusTab(t.value)}
                className={cn(
                  "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                  statusTab === t.value
                    ? "bg-primary text-white"
                    : "border border-[#D3E6D9] bg-white text-brand-dark"
                )}
              >
                {t.label} · {t.count}
              </button>
            ))}
          </div>
          <div className="flex gap-2.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AdminPostCategory | "all")}
              className="h-9.5 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark"
            >
              <option value="all">Chuyên mục: Tất cả</option>
              {(Object.entries(POST_CATEGORY_LABEL) as [AdminPostCategory, string][]).map(
                ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                )
              )}
            </select>
            <select className="h-9.5 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark">
              <option>Mới nhất</option>
              <option>Lượt xem</option>
              <option>Tiêu đề A–Z</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                <th className="px-4 py-3">Tiêu đề</th>
                <th className="px-4 py-3 whitespace-nowrap">Chuyên mục</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">Hot</th>
                <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Lượt xem</th>
                <th className="px-4 py-3 whitespace-nowrap">Ngày đăng</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((post) => {
                const isHot = hotById[post.id] ?? post.isHot
                return (
                  <tr key={post.id} className="border-b border-[#EEF4F0] last:border-0 hover:bg-[#F4FAF6]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ImagePlaceholder label="Ảnh tin" className="h-11 w-16 shrink-0" />
                        <div className="flex flex-col gap-0.5">
                          <strong className="line-clamp-1 text-sm font-bold text-brand-dark">
                            {post.title}
                          </strong>
                          <span className="text-xs text-[#7A9384]">/tin-tuc/{post.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <PostCategoryPill category={post.category} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <StarToggle
                        active={isHot}
                        title="Tin hot"
                        onChange={(v) => setHotById((prev) => ({ ...prev, [post.id]: v }))}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <PostStatusPill status={post.status} />
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-[#3D5446]">
                      {post.views !== null ? post.views.toLocaleString("vi-VN") : "—"}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-[#4B6354]">{post.publishedAtLabel}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/posts/${post.id}`}
                        aria-label={`Sửa ${post.title}`}
                        className="inline-flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]"
                      >
                        <PencilIcon className="size-4 text-primary" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
