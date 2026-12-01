"use client"

import { useId, useState } from "react"
import { ExternalLinkIcon, GripVerticalIcon, XIcon } from "lucide-react"

import { DashedAddButton, RichTextToolbar } from "@/components/admin/rich-text-toolbar"
import { SeoCard } from "@/components/admin/seo-card"
import { SegmentedControl } from "@/components/admin/segmented-control"
import { EditHeader } from "@/components/admin/edit-header"
import { ToggleSwitch } from "@/components/admin/toggle-switch"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { productCategories } from "@/config/site"
import type { AdminRentalStatus } from "@/features/admin/types"
import { cn } from "@/lib/utils"

const TABS = [
  "Thông tin chung",
  "Thông số kỹ thuật",
  "Mô tả & Hỏi đáp",
  "Cho thuê",
  "SEO",
] as const
type Tab = (typeof TABS)[number]

type SpecRow = { id: string; label: string; value: string }

function SpecRows({
  rows,
  onChange,
}: {
  rows: SpecRow[]
  onChange: (rows: SpecRow[]) => void
}) {
  function update(id: string, patch: Partial<SpecRow>) {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)))
  }
  function remove(id: string) {
    onChange(rows.filter((row) => row.id !== id))
  }
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((row) => (
        <div key={row.id} className="flex items-center gap-2">
          <GripVerticalIcon className="size-4 shrink-0 cursor-grab text-[#9AB0A2]" aria-hidden />
          <input
            value={row.label}
            onChange={(e) => update(row.id, { label: e.target.value })}
            placeholder="Tên thông số"
            className="h-10 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
          />
          <input
            value={row.value}
            onChange={(e) => update(row.id, { value: e.target.value })}
            placeholder="Giá trị"
            className="h-10 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary"
          />
          <button
            type="button"
            aria-label="Xóa dòng"
            onClick={() => remove(row.id)}
            className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-[#D3E6D9]"
          >
            <XIcon className="size-4 text-[#4B6354]" aria-hidden />
          </button>
        </div>
      ))}
    </div>
  )
}

export function ProductEditForm({
  mode,
  name: initialName,
  code: initialCode,
}: {
  mode: "new" | "edit"
  name?: string
  code?: string
}) {
  const formId = useId()
  const [tab, setTab] = useState<Tab>("Thông tin chung")
  const [name, setName] = useState(initialName ?? "")
  const [code] = useState(initialCode ?? "")
  const [isRentable, setIsRentable] = useState(mode === "edit")
  const [rentalStatus, setRentalStatus] = useState<Exclude<AdminRentalStatus, null>>("san-sang")
  const [featured, setFeatured] = useState(mode === "edit")
  const [equipment, setEquipment] = useState(["Bơm cấp bùn", "Bồn pha polymer", "Tủ điện"])
  const [relatedProducts, setRelatedProducts] = useState([
    "Khung bản [MODEL 2]",
    "Vải lọc PP [MODEL]",
  ])
  const [keySpecs, setKeySpecs] = useState<SpecRow[]>([
    { id: "k1", label: "Diện tích lọc", value: "[xx] m²" },
    { id: "k2", label: "Số tấm lọc", value: "[xx] tấm" },
    { id: "k3", label: "Động cơ", value: "[xx] kW" },
  ])
  const [fullSpecs, setFullSpecs] = useState<SpecRow[]>([
    { id: "s1", label: "Kích thước tấm lọc", value: "[xx]×[xx] mm" },
    { id: "s2", label: "Áp lực ép", value: "[xx] MPa" },
    { id: "s3", label: "Kích thước máy (D×R×C)", value: "[xx] mm" },
    { id: "s4", label: "Trọng lượng", value: "[xx] kg" },
  ])
  const [faqs, setFaqs] = useState([
    { id: "f1", question: "Máy phù hợp loại bùn nào?", answer: "" },
    { id: "f2", question: "Thời gian giao hàng bao lâu?", answer: "" },
  ])

  return (
    <>
      <EditHeader
        backHref="/admin/products"
        title={mode === "new" ? "Thêm sản phẩm" : name || "Sửa sản phẩm"}
        meta={mode === "edit" ? `Mã ${code} · Danh mục: Máy ép bùn khung bản` : undefined}
        statusLine={mode === "new" ? "● Nháp — chưa lưu lần nào" : "● Đã xuất bản · Cập nhật 10:42 · 30/11/2026"}
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-[14px] border border-[#E1ECE4] bg-white">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-[#E1ECE4] px-4.5">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "border-b-[3px] px-3 py-3.5 text-sm font-bold whitespace-nowrap",
                  tab === t ? "border-primary text-primary" : "border-transparent text-[#4B6354]"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="p-5">
            {tab === "Thông tin chung" && (
              <div className="flex flex-col gap-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-[13px] font-bold text-brand-dark">Tên sản phẩm</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Máy ép bùn khung bản [MODEL 1]"
                      className="h-12.5 rounded-[10px] border border-[#D3E6D9] px-3.5 text-lg font-bold text-brand-dark outline-none focus-visible:border-primary"
                    />
                  </label>
                  <Field label="Đường dẫn" defaultValue="may-ep-bun-khung-ban/model-1" />
                  <Field label="Mã sản phẩm" defaultValue={code || "KB-01"} />
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-brand-dark">Danh mục</span>
                    <select className="h-10.5 rounded-[10px] border border-[#D3E6D9] px-3 text-sm text-brand-dark">
                      {productCategories.map((c) => (
                        <option key={c.slug}>{c.name}</option>
                      ))}
                    </select>
                  </label>
                  <Field label="Xuất xứ" defaultValue="[XUẤT XỨ]" />
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-brand-dark">Tình trạng</span>
                    <select className="h-10.5 rounded-[10px] border border-[#D3E6D9] px-3 text-sm text-brand-dark">
                      <option>Còn hàng</option>
                      <option>Đặt hàng</option>
                      <option>Ngừng</option>
                    </select>
                  </label>
                  <Field label="Giá hiển thị" defaultValue="Liên hệ" />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-bold text-brand-dark">
                    Thư viện ảnh <span className="font-normal text-[#7A9384]">— kéo để sắp xếp, ảnh đầu là ảnh chính</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className={cn("relative", i === 0 && "outline-2 outline-offset-2 outline-primary rounded-md")}>
                        <ImagePlaceholder label={`Ảnh ${i + 1}`} className="h-24 w-full" />
                        {i === 0 && (
                          <span className="absolute top-1.5 left-1.5 rounded bg-primary px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                            ẢNH CHÍNH
                          </span>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      className="flex h-24 flex-col items-center justify-center gap-1 rounded-md border-1.5 border-dashed border-primary bg-[#F4FAF6] text-xs font-bold text-primary"
                    >
                      Tải ảnh lên
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-brand-dark">Video (MP4)</span>
                    <button
                      type="button"
                      className="flex h-11.5 items-center justify-center rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] text-sm font-semibold text-primary"
                    >
                      Chọn video · tối đa [xx] MB
                    </button>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-brand-dark">Catalog PDF</span>
                    <div className="flex h-11.5 items-center gap-2 rounded-[10px] border border-[#D3E6D9] px-3 text-sm text-brand-dark">
                      catalog-kb-01.pdf · 2,4 MB
                    </div>
                  </label>
                </div>
              </div>
            )}

            {tab === "Thông số kỹ thuật" && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                  <span className="text-[13px] font-bold text-brand-dark">
                    Thông số chính <span className="font-normal text-[#7A9384]">— tối đa 3, hiện trên thẻ sản phẩm</span>
                  </span>
                  <SpecRows rows={keySpecs} onChange={setKeySpecs} />
                  {keySpecs.length < 3 && (
                    <DashedAddButton
                      label="Thêm dòng"
                      onClick={() => setKeySpecs((r) => [...r, { id: `${formId}-${r.length}`, label: "", value: "" }])}
                    />
                  )}
                </div>
                <div className="border-t border-[#EEF4F0] pt-5">
                  <span className="mb-2.5 block text-[13px] font-bold text-brand-dark">Bảng thông số đầy đủ</span>
                  <SpecRows rows={fullSpecs} onChange={setFullSpecs} />
                  <div className="mt-2.5">
                    <DashedAddButton
                      label="Thêm dòng"
                      onClick={() => setFullSpecs((r) => [...r, { id: `${formId}-f${r.length}`, label: "", value: "" }])}
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === "Mô tả & Hỏi đáp" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-0 overflow-hidden rounded-[10px] border border-[#E1ECE4]">
                  <RichTextToolbar />
                  <div className="flex min-h-45 flex-col gap-3 p-5 text-[15px] leading-relaxed text-[#3D5446]">
                    <h2 className="text-xl font-bold text-brand-dark">Ưu điểm</h2>
                    <p>[Cấu tạo, nguyên lý, ứng dụng. Nội dung nằm sẵn trong HTML.]</p>
                    <ImagePlaceholder label="Ảnh minh họa" className="h-35 w-full" />
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="text-[13px] font-bold text-brand-dark">
                    Hỏi đáp <span className="font-normal text-[#7A9384]">— tạo dữ liệu FAQ cho Google</span>
                  </span>
                  {faqs.map((faq, index) => (
                    <details key={faq.id} open={index === 0} className="rounded-[10px] border border-[#D3E6D9] p-3.5">
                      <summary className="cursor-pointer text-sm font-bold text-brand-dark">
                        {faq.question}
                      </summary>
                      <textarea
                        rows={2}
                        placeholder="Câu trả lời…"
                        className="mt-2.5 w-full rounded-[10px] border border-[#D3E6D9] p-2.5 text-sm outline-none focus-visible:border-primary"
                      />
                    </details>
                  ))}
                  <DashedAddButton
                    label="Thêm câu hỏi"
                    onClick={() =>
                      setFaqs((f) => [...f, { id: `${formId}-q${f.length}`, question: "Câu hỏi mới", answer: "" }])
                    }
                  />
                </div>
              </div>
            )}

            {tab === "Cho thuê" && (
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gold bg-[#FEF9C3] p-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#713F12]">Sản phẩm này có cho thuê</p>
                    <p className="text-xs text-[#713F12]/80">
                      Hiện nhãn &quot;CÓ CHO THUÊ&quot;, nút &quot;Hỏi thuê máy này&quot; và có mặt trên
                      trang Cho thuê
                    </p>
                  </div>
                  <ToggleSwitch checked={isRentable} onChange={setIsRentable} label="Có cho thuê" />
                </div>

                {isRentable && (
                  <>
                    <div className="flex flex-col gap-2">
                      <span className="text-[13px] font-bold text-brand-dark">Trạng thái cho thuê</span>
                      <SegmentedControl
                        value={rentalStatus}
                        onChange={setRentalStatus}
                        options={[
                          { value: "san-sang", label: "Sẵn sàng", activeTextClassName: "text-[#166534]" },
                          { value: "dang-cho-thue", label: "Đang cho thuê", activeTextClassName: "text-[#7A4B00]" },
                          { value: "bao-tri", label: "Bảo trì", activeTextClassName: "text-[#55625A]" },
                        ]}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Thuê tối thiểu (ngày)" defaultValue="7" type="number" />
                      <Field label="Đơn giá thuê hiển thị" defaultValue="Liên hệ" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="text-[13px] font-bold text-brand-dark">Thiết bị đi kèm</span>
                      <div className="flex flex-wrap gap-2">
                        {equipment.map((item) => (
                          <span
                            key={item}
                            className="flex items-center gap-1.5 rounded-full bg-[#EAF6EE] px-3 py-1.5 text-sm font-semibold text-[#0F6630]"
                          >
                            {item}
                            <button
                              type="button"
                              aria-label={`Bỏ ${item}`}
                              onClick={() => setEquipment((prev) => prev.filter((e) => e !== item))}
                            >
                              <XIcon className="size-3.5" aria-hidden />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          className="rounded-full border border-dashed border-primary bg-[#F4FAF6] px-3 py-1.5 text-sm font-bold text-primary"
                        >
                          + Thêm
                        </button>
                      </div>
                    </div>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold text-brand-dark">Ghi chú điều kiện thuê</span>
                      <textarea
                        rows={3}
                        placeholder="VD: đặt cọc, chi phí vận chuyển, điều kiện lắp đặt…"
                        className="rounded-[10px] border border-[#D3E6D9] p-3 text-sm outline-none focus-visible:border-primary"
                      />
                    </label>
                  </>
                )}
              </div>
            )}

            {tab === "SEO" && (
              <SeoCard
                breadcrumbPath="[tenmien].vn › san-pham › khung-ban › model-1"
                defaultTitle={name || "Máy ép bùn khung bản [MODEL 1] - Báo giá, thông số, lắp đặt"}
                defaultDescription="[Mô tả SEO 150-160 ký tự có từ khóa chính.]"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Xuất bản</h2>
            <Row label="Trạng thái">
              <span className="font-bold text-[#166534]">● Đã xuất bản</span>
            </Row>
            <Row label="Cập nhật">10:42 · 30/11/2026</Row>
            <a href="#" className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
              <ExternalLinkIcon className="size-3.5" aria-hidden />
              Xem trên website
            </a>
          </div>

          <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Hiển thị</h2>
            <div className="flex items-center justify-between rounded-[10px] bg-[#FEF9C3] p-3">
              <div>
                <p className="text-sm font-semibold text-[#713F12]">Nổi bật trên trang chủ</p>
                <p className="text-xs text-[#713F12]/80">Đang dùng 3/3 vị trí</p>
              </div>
              <ToggleSwitch checked={featured} onChange={setFeatured} label="Nổi bật trên trang chủ" />
            </div>
            <Field label="Thứ tự trong danh mục" defaultValue="1" type="number" />
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Sản phẩm liên quan</h2>
            <div className="flex flex-col gap-2">
              {relatedProducts.map((p) => (
                <div key={p} className="flex items-center gap-2.5 rounded-[10px] border border-[#EEF4F0] p-2">
                  <ImagePlaceholder label="SP" className="size-10 shrink-0" />
                  <span className="flex-1 truncate text-sm font-semibold text-brand-dark">{p}</span>
                  <button
                    type="button"
                    aria-label={`Bỏ ${p}`}
                    onClick={() => setRelatedProducts((prev) => prev.filter((x) => x !== p))}
                  >
                    <XIcon className="size-4 text-[#4B6354]" aria-hidden />
                  </button>
                </div>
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

function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string
  defaultValue?: string
  type?: string
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-bold text-brand-dark">{label}</span>
      <input
        type={type}
        defaultValue={defaultValue}
        className="h-10.5 rounded-[10px] border border-[#D3E6D9] px-3 text-sm text-brand-dark outline-none focus-visible:border-primary"
      />
    </label>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-[#4B6354]">{label}</span>
      {children}
    </div>
  )
}
