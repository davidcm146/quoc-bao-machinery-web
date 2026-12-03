"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, useWatch, type SubmitHandler } from "react-hook-form"
import { toast } from "sonner"

import { EditHeader } from "@/components/admin/edit-header"
import { FaqListEditor, SpecListEditor } from "@/components/admin/content-list-editors"
import { ImageGalleryInput, toGalleryImages, toStoredImages } from "@/components/admin/media/image-gallery-input"
import { VideoInput, toStoredVideos, toVideoItems } from "@/components/admin/media/video-input"
import { SegmentedControl } from "@/components/admin/segmented-control"
import { ToggleSwitch } from "@/components/admin/toggle-switch"
import { createProductAction, deleteProductAction, updateProductAction } from "@/features/products/actions"
import { getProductCategoryByCode, productCategoryDefinitions } from "@/features/products/categories"
import { productInputSchema, type Product, type ProductInput } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"
import type { StoredImage } from "@/types/common"

const TABS = ["Thông tin chung", "Mô tả & thông số", "Hỏi đáp"] as const
type Tab = (typeof TABS)[number]

function emptyValues(): ProductInput {
  return {
    category: productCategoryDefinitions[0].code,
    nameVi: "",
    nameEn: "",
    slugVi: "",
    slugEn: "",
    descriptionVi: "",
    descriptionEn: "",
    specificationsVi: "",
    specificationsEn: "",
    faqsVi: [],
    faqsEn: [],
    images: [],
    videos: [],
    rentable: false,
    rentalStatus: null,
  }
}

function valuesFromProduct(product: Product): ProductInput {
  return {
    category: product.category,
    nameVi: product.nameVi,
    nameEn: product.nameEn ?? "",
    slugVi: product.slugVi,
    slugEn: product.slugEn ?? "",
    descriptionVi: product.descriptionVi ?? "",
    descriptionEn: product.descriptionEn ?? "",
    specificationsVi: product.specificationsVi ?? "",
    specificationsEn: product.specificationsEn ?? "",
    faqsVi: product.faqsVi,
    faqsEn: product.faqsEn,
    images: product.images,
    videos: product.videos,
    rentable: product.rentable,
    rentalStatus: product.rentalStatus,
  }
}

export function ProductEditForm({ mode, product }: { mode: "new" | "edit"; product?: Product }) {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>("Thông tin chung")
  const [isDeleting, setIsDeleting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productInputSchema),
    defaultValues: product ? valuesFromProduct(product) : emptyValues(),
  })

  const category = useWatch({ control, name: "category" })
  const categoryDefinition = getProductCategoryByCode(category)
  const rentable = useWatch({ control, name: "rentable" })

  const onSubmit: SubmitHandler<ProductInput> = async (data) => {
    const result = mode === "new" ? await createProductAction(data) : await updateProductAction(product!.id, data)

    if (!result.ok) {
      toast.error(result.error)
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof ProductInput, { message: messages[0] })
      }
      return
    }

    if (mode === "new") {
      toast.success("Đã tạo sản phẩm")
      router.push("/admin/products")
    } else {
      toast.success("Đã lưu thay đổi")
      router.push(`/admin/products/${result.data.id}`)
    }
    router.refresh()
  }

  async function handleDelete() {
    if (!product) return
    if (!window.confirm(`Xóa sản phẩm "${product.nameVi}"? Không thể hoàn tác.`)) return

    setIsDeleting(true)
    const result = await deleteProductAction(product.id)
    if (!result.ok) {
      toast.error(result.error)
      setIsDeleting(false)
      return
    }
    toast.success("Đã xóa sản phẩm")
    router.push("/admin/products")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <EditHeader
        backHref="/admin/products"
        title={mode === "new" ? "Thêm sản phẩm" : product?.nameVi || "Sửa sản phẩm"}
        meta={mode === "edit" && categoryDefinition ? `Mã ${product!.id} · Danh mục: ${categoryDefinition.name.vi}` : undefined}
        statusLine={
          mode === "new"
            ? "● Chưa lưu lần nào"
            : `● Cập nhật ${product!.updatedAt.toLocaleString("vi-VN")}`
        }
        previewHref={
          mode === "edit" && categoryDefinition ? routes.product(categoryDefinition.slug.vi, product!.slugVi) : undefined
        }
        saving={isSubmitting}
        saveLabel={mode === "new" ? "Tạo sản phẩm" : "Lưu thay đổi"}
        onDelete={mode === "edit" ? handleDelete : undefined}
        deleting={isDeleting}
      />

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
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
                  <TextField
                    label="Tên sản phẩm (Tiếng Việt)"
                    required
                    className="sm:col-span-2 text-lg font-bold"
                    placeholder="VD: Máy ép bùn trục vít đa đĩa MDSP-500"
                    error={errors.nameVi?.message}
                    {...register("nameVi")}
                  />
                  <TextField
                    label="Đường dẫn (Tiếng Việt)"
                    required
                    placeholder="may-ep-bun-truc-vit-da-dia-mdsp-500"
                    error={errors.slugVi?.message}
                    {...register("slugVi")}
                  />
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-brand-dark">Danh mục</span>
                    <select
                      {...register("category")}
                      className="h-10.5 rounded-[10px] border border-[#D3E6D9] px-3 text-sm text-brand-dark"
                    >
                      {productCategoryDefinitions.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name.vi}
                        </option>
                      ))}
                    </select>
                  </label>
                  <TextField
                    label="Tên sản phẩm (English)"
                    hint="để trống nếu chưa có trang tiếng Anh"
                    error={errors.nameEn?.message}
                    {...register("nameEn")}
                  />
                  <TextField
                    label="Đường dẫn (English)"
                    hint="để trống nếu chưa có trang tiếng Anh"
                    error={errors.slugEn?.message}
                    {...register("slugEn")}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-bold text-brand-dark">
                    Thư viện ảnh <span className="font-normal text-[#7A9384]">— ảnh đầu là ảnh chính</span>
                  </span>
                  <Controller
                    control={control}
                    name="images"
                    render={({ field }) => {
                      // RHF types this from the zod *input*; the form always holds already-validated
                      // (output-shaped) images, never a raw unparsed one.
                      const images = (field.value ?? []) as StoredImage[]
                      return (
                        <ImageGalleryInput
                          folder="products"
                          value={toGalleryImages(images)}
                          onChange={(update) => field.onChange(toStoredImages(update(toGalleryImages(images))))}
                        />
                      )
                    }}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-bold text-brand-dark">Video</span>
                  <Controller
                    control={control}
                    name="videos"
                    render={({ field }) => (
                      <VideoInput
                        value={toVideoItems(field.value ?? [])}
                        onChange={(update) => field.onChange(toStoredVideos(update(toVideoItems(field.value ?? []))))}
                      />
                    )}
                  />
                </div>
              </div>
            )}

            {tab === "Mô tả & thông số" && (
              <div className="flex flex-col gap-5">
                <TextareaField
                  label="Mô tả (Tiếng Việt)"
                  rows={5}
                  placeholder="Cấu tạo, nguyên lý, ứng dụng…"
                  error={errors.descriptionVi?.message}
                  {...register("descriptionVi")}
                />
                <TextareaField
                  label="Mô tả (English)"
                  rows={5}
                  error={errors.descriptionEn?.message}
                  {...register("descriptionEn")}
                />
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold text-brand-dark">Thông số kỹ thuật (Tiếng Việt)</span>
                  <Controller
                    control={control}
                    name="specificationsVi"
                    render={({ field }) => (
                      <SpecListEditor value={field.value ?? null} onChange={field.onChange} />
                    )}
                  />
                  {errors.specificationsVi && (
                    <span className="text-xs text-destructive">{errors.specificationsVi.message}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 border-t border-[#EEF4F0] pt-5">
                  <span className="text-[13px] font-bold text-brand-dark">Thông số kỹ thuật (English)</span>
                  <Controller
                    control={control}
                    name="specificationsEn"
                    render={({ field }) => (
                      <SpecListEditor value={field.value ?? null} onChange={field.onChange} />
                    )}
                  />
                </div>
              </div>
            )}

            {tab === "Hỏi đáp" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="text-[13px] font-bold text-brand-dark">
                    Hỏi đáp (Tiếng Việt) <span className="font-normal text-[#7A9384]">— tạo dữ liệu FAQ cho Google</span>
                  </span>
                  <Controller
                    control={control}
                    name="faqsVi"
                    render={({ field }) => <FaqListEditor value={field.value ?? []} onChange={field.onChange} />}
                  />
                </div>
                <div className="flex flex-col gap-2.5 border-t border-[#EEF4F0] pt-5">
                  <span className="text-[13px] font-bold text-brand-dark">Hỏi đáp (English)</span>
                  <Controller
                    control={control}
                    name="faqsEn"
                    render={({ field }) => <FaqListEditor value={field.value ?? []} onChange={field.onChange} />}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Cho thuê</h2>
            <Controller
              control={control}
              name="rentable"
              render={({ field }) => (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gold bg-[#FEF9C3] p-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#713F12]">Sản phẩm này có cho thuê</p>
                    <p className="text-xs text-[#713F12]/80">
                      Hiện trên trang &quot;Cho thuê máy ép bùn&quot; ở website
                    </p>
                  </div>
                  <ToggleSwitch checked={field.value ?? false} onChange={field.onChange} label="Có cho thuê" />
                </div>
              )}
            />
            {rentable && (
              <Controller
                control={control}
                name="rentalStatus"
                render={({ field }) => (
                  <SegmentedControl
                    value={field.value ?? "AVAILABLE"}
                    onChange={field.onChange}
                    options={[
                      { value: "AVAILABLE", label: "Sẵn sàng", activeTextClassName: "text-[#166534]" },
                      { value: "RENTED", label: "Đang cho thuê", activeTextClassName: "text-[#7A4B00]" },
                      { value: "MAINTENANCE", label: "Bảo trì", activeTextClassName: "text-[#55625A]" },
                    ]}
                  />
                )}
              />
            )}
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5 text-sm text-[#4B6354]">
            <h2 className="text-[17px] font-bold text-brand-dark">Ghi chú</h2>
            <p>
              Sản phẩm chỉ có trang tiếng Anh khi cả tên và đường dẫn tiếng Anh đều được nhập — để
              trống cả hai nếu chưa có bản dịch.
            </p>
          </div>
        </div>
      </div>
    </form>
  )
}

function TextField({
  label,
  hint,
  error,
  required,
  className,
  ...props
}: {
  label: string
  hint?: string
  error?: string
  required?: boolean
  className?: string
} & React.ComponentProps<"input">) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[13px] font-bold text-brand-dark">
        {label}
        {required && <span className="text-destructive"> *</span>}
        {hint && <span className="font-normal text-[#7A9384]"> — {hint}</span>}
      </span>
      <input
        aria-invalid={!!error}
        className={cn(
          "h-10.5 rounded-[10px] border px-3.5 text-sm text-brand-dark outline-none focus-visible:border-primary",
          error ? "border-destructive" : "border-[#D3E6D9]"
        )}
        {...props}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}

function TextareaField({
  label,
  error,
  rows = 3,
  ...props
}: {
  label: string
  error?: string
  rows?: number
} & React.ComponentProps<"textarea">) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-bold text-brand-dark">{label}</span>
      <textarea
        rows={rows}
        aria-invalid={!!error}
        className={cn(
          "rounded-[10px] border p-3 text-sm outline-none focus-visible:border-primary",
          error ? "border-destructive" : "border-[#D3E6D9]"
        )}
        {...props}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}
