import Link from "next/link"
import { PencilIcon, PlusIcon } from "lucide-react"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import type { ArticleCategory, Article } from "@/features/articles/schema"
import { mainImageView } from "@/lib/media"
import { cn } from "@/lib/utils"

type Props = {
  items: Article[]
  total: number
  page: number
  pageSize: number
  categories: { code: ArticleCategory; name: string }[]
  categoryCounts: Record<string, number>
  currentCategory?: ArticleCategory
  currentSearch: string
}

function tabHref(category?: string) {
  return category ? `/admin/posts?category=${category}` : "/admin/posts"
}

export function PostsList({
  items,
  total,
  page,
  pageSize,
  categories,
  categoryCounts,
  currentCategory,
  currentSearch,
}: Props) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const allCount = Object.values(categoryCounts).reduce((sum, n) => sum + n, 0)

  function pageHref(targetPage: number) {
    const qs = new URLSearchParams()
    if (currentCategory) qs.set("category", currentCategory)
    if (currentSearch) qs.set("search", currentSearch)
    if (targetPage > 1) qs.set("page", String(targetPage))
    const query = qs.toString()
    return query ? `/admin/posts?${query}` : "/admin/posts"
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-brand-dark">Tin tức</h1>
          <p className="text-sm text-[#4B6354]">{total} bài viết.</p>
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
            <Link
              href={tabHref()}
              className={cn(
                "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                !currentCategory ? "bg-primary text-white" : "border border-[#D3E6D9] bg-white text-brand-dark"
              )}
            >
              Tất cả · {allCount}
            </Link>
            {categories.map((category) => (
              <Link
                key={category.code}
                href={tabHref(category.code)}
                className={cn(
                  "flex h-8.5 items-center gap-1 rounded-full px-3 text-[13px] font-bold whitespace-nowrap",
                  currentCategory === category.code
                    ? "bg-primary text-white"
                    : "border border-[#D3E6D9] bg-white text-brand-dark"
                )}
              >
                {category.name} · {categoryCounts[category.code] ?? 0}
              </Link>
            ))}
          </div>
          <form action="/admin/posts" method="GET" className="flex items-center gap-2">
            {currentCategory && <input type="hidden" name="category" value={currentCategory} />}
            <input
              type="search"
              name="search"
              defaultValue={currentSearch}
              placeholder="Tiêu đề bài viết…"
              className="h-9.5 w-65 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
            />
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F8FBF9] text-xs font-bold tracking-[0.04em] text-[#4B6354]">
                <th className="px-4 py-3">Tiêu đề</th>
                <th className="px-4 py-3 whitespace-nowrap">Chuyên mục</th>
                <th className="px-4 py-3 whitespace-nowrap">Tiếng Anh</th>
                <th className="px-4 py-3 whitespace-nowrap">Cập nhật</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((post) => (
                <tr key={post.id} className="border-b border-[#EEF4F0] last:border-0 hover:bg-[#F4FAF6]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ImagePlaceholder
                        label="Ảnh tin"
                        src={mainImageView(post.images, "vi")?.url}
                        sizes="64px"
                        className="h-11 w-16 shrink-0"
                      />
                      <div className="flex flex-col gap-0.5">
                        <strong className="line-clamp-1 text-sm font-bold text-brand-dark">{post.titleVi}</strong>
                        <span className="text-xs text-[#7A9384]">/tin-tuc/{post.slugVi}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#3D5446]">
                    {categories.find((c) => c.code === post.category)?.name ?? post.category}
                  </td>
                  <td className="px-4 py-3 text-sm text-[#3D5446]">
                    {post.titleEn && post.slugEn ? "Có" : "—"}
                  </td>
                  <td className="px-4 py-3 text-[13px] text-[#4B6354]">
                    {post.updatedAt.toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      aria-label={`Sửa ${post.titleVi}`}
                      className="inline-flex size-8.5 items-center justify-center rounded-lg border border-[#D3E6D9]"
                    >
                      <PencilIcon className="size-4 text-primary" aria-hidden />
                    </Link>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-[#7A9384]">
                    Không có bài viết nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 border-t border-[#E1ECE4] p-3.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === page ? "page" : undefined}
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
    </>
  )
}
