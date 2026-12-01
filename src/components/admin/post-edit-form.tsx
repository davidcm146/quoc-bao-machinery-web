"use client"

import { useState } from "react"
import { XIcon } from "lucide-react"

import { EditHeader } from "@/components/admin/edit-header"
import { RichTextToolbar } from "@/components/admin/rich-text-toolbar"
import { SeoCard } from "@/components/admin/seo-card"
import { ToggleSwitch } from "@/components/admin/toggle-switch"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { POST_CATEGORY_LABEL, type AdminPostCategory } from "@/features/admin/types"
import { cn } from "@/lib/utils"

const CATEGORY_OPTIONS = Object.entries(POST_CATEGORY_LABEL) as [AdminPostCategory, string][]

export function PostEditForm({
  mode,
  title: initialTitle,
  slug: initialSlug,
}: {
  mode: "new" | "edit"
  title?: string
  slug?: string
}) {
  const [title, setTitle] = useState(initialTitle ?? "")
  const [slug, setSlug] = useState(initialSlug ?? "")
  const [category, setCategory] = useState<AdminPostCategory>("tin-san-pham")
  const [isHot, setIsHot] = useState(mode === "edit")
  const [relatedProducts, setRelatedProducts] = useState([
    "Máy ép bùn khung bản [MODEL 1]",
    "Vải lọc PP [MODEL]",
  ])

  return (
    <>
      <EditHeader
        backHref="/admin/posts"
        title={mode === "new" ? "Đăng tin mới" : "Sửa tin"}
        statusLine={
          mode === "new"
            ? "● Nháp — chưa lưu lần nào"
            : "● Nháp · Tự động lưu lúc 10:42"
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">Tiêu đề</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nhập tiêu đề tin…"
                className="h-13 rounded-[10px] border border-[#D3E6D9] px-3.5 text-xl font-bold text-brand-dark outline-none focus-visible:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">Đường dẫn</span>
              <div className="flex overflow-hidden rounded-[10px] border border-[#D3E6D9]">
                <span className="flex items-center bg-[#F8FBF9] px-3.5 text-sm text-[#7A9384]">/tin-tuc/</span>
                <input
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="h-10.5 flex-1 px-3 text-sm text-brand-dark outline-none"
                />
              </div>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">
                Tóm tắt <span className="font-normal text-[#7A9384]">— hiện trên thẻ tin</span>
              </span>
              <textarea
                rows={2}
                defaultValue="[Tóm tắt 1-2 câu về nội dung tin.]"
                className="rounded-[10px] border border-[#D3E6D9] p-3 text-sm outline-none focus-visible:border-primary"
              />
            </label>
          </div>

          <div className="flex flex-col gap-0 overflow-hidden rounded-[14px] border border-[#E1ECE4] bg-white">
            <div className="p-5 pb-0">
              <h2 className="text-[17px] font-bold text-brand-dark">Nội dung</h2>
            </div>
            <div className="mt-3">
              <RichTextToolbar />
            </div>
            <div className="flex min-h-65 flex-col gap-3 p-5.5 text-[15px] leading-relaxed text-[#3D5446]">
              <h2 className="text-xl font-bold text-brand-dark">
                Máy ép bùn khung bản [MODEL] có gì mới?
              </h2>
              <p>[Nội dung bài viết nằm sẵn trong HTML để tốt cho SEO.]</p>
              <figure className="flex flex-col gap-1.5">
                <ImagePlaceholder label="Ảnh minh họa" className="h-44 w-full" />
                <figcaption className="text-xs text-[#7A9384]">[Chú thích ảnh]</figcaption>
              </figure>
              <p>[Đoạn tiếp theo…]</p>
              <div className="flex items-center gap-3 rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] p-3">
                <ImagePlaceholder label="SP" className="h-11 w-14 shrink-0" />
                <div className="flex flex-col gap-0.5 text-sm">
                  <strong className="font-bold text-brand-dark">
                    Khối sản phẩm: Máy ép bùn khung bản [MODEL]
                  </strong>
                  <span className="text-xs text-[#4B6354]">
                    Hiện thẻ sản phẩm kèm nút Báo giá trong bài
                  </span>
                </div>
              </div>
            </div>
          </div>

          <SeoCard
            breadcrumbPath={`[tenmien].vn › tin-tuc › ${slug || "..."}`}
            defaultTitle={title || "Ra mắt máy ép bùn khung bản [MODEL] thế hệ mới"}
            defaultDescription="[Mô tả SEO 150-160 ký tự có từ khóa chính.]"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Xuất bản</h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">Trạng thái</span>
              <select className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark">
                <option>Nháp</option>
                <option>Đã đăng</option>
                <option>Hẹn giờ</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">Ngày đăng</span>
              <input
                type="datetime-local"
                className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">Tác giả</span>
              <select className="h-10 rounded-[10px] border border-[#D3E6D9] px-2.5 text-sm text-brand-dark">
                <option>[Tên quản trị]</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Chuyên mục</h2>
            <div className="flex flex-col gap-2">
              {CATEGORY_OPTIONS.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setCategory(value)}
                  className={cn(
                    "rounded-[10px] px-3 py-2.5 text-left text-sm font-semibold text-brand-dark",
                    category === value ? "border-2 border-primary bg-[#F4FAF6]" : "border border-[#D3E6D9]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-[10px] bg-[#FDF3EF] p-3">
              <span className="text-sm font-semibold text-[#9A3412]">Đánh dấu tin hot</span>
              <ToggleSwitch checked={isHot} onChange={setIsHot} label="Đánh dấu tin hot" />
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Ảnh bìa</h2>
            <div className="relative">
              <ImagePlaceholder label="Ảnh bìa 1200×630" className="h-38 w-full" />
              <button
                type="button"
                aria-label="Gỡ ảnh bìa"
                className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-black/55 text-white"
              >
                <XIcon className="size-3.5" aria-hidden />
              </button>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">
                Mô tả ảnh (alt) <span className="font-normal text-[#C2410C]">*</span>
              </span>
              <input
                placeholder="VD: Máy ép bùn khung bản model mới lắp đặt tại nhà máy…"
                className="h-10 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Sản phẩm liên quan</h2>
            <div className="flex flex-col gap-2">
              {relatedProducts.map((name) => (
                <span
                  key={name}
                  className="flex items-center justify-between gap-2 rounded-full bg-[#EAF6EE] px-3 py-1.5 text-sm font-semibold text-[#0F6630]"
                >
                  {name}
                  <button
                    type="button"
                    aria-label={`Bỏ ${name}`}
                    onClick={() => setRelatedProducts((prev) => prev.filter((p) => p !== name))}
                  >
                    <XIcon className="size-3.5" aria-hidden />
                  </button>
                </span>
              ))}
            </div>
            <input
              placeholder="+ Thêm sản phẩm…"
              className="h-10 rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] px-3 text-sm text-primary outline-none placeholder:text-primary"
            />
          </div>
        </div>
      </div>
    </>
  )
}
