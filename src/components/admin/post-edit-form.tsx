"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, type SubmitHandler } from "react-hook-form"
import { toast } from "sonner"

import { EditHeader } from "@/components/admin/edit-header"
import { FaqListEditor } from "@/components/admin/content-list-editors"
import { ImageGalleryInput, toGalleryImages, toStoredImages } from "@/components/admin/media/image-gallery-input"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { createArticleAction, deleteArticleAction, updateArticleAction } from "@/features/articles/actions"
import { articleCategoryDefinitions } from "@/features/articles/categories"
import { articleInputSchema, type Article, type ArticleInput } from "@/features/articles/schema"
import { cn } from "@/lib/utils"
import type { StoredImage } from "@/types/common"

function emptyValues(): ArticleInput {
  return {
    category: articleCategoryDefinitions[0].code,
    titleVi: "",
    titleEn: "",
    slugVi: "",
    slugEn: "",
    excerptVi: "",
    excerptEn: "",
    contentVi: "",
    contentEn: "",
    faqsVi: [],
    faqsEn: [],
    images: [],
  }
}

function valuesFromArticle(article: Article): ArticleInput {
  return {
    category: article.category,
    titleVi: article.titleVi,
    titleEn: article.titleEn,
    slugVi: article.slugVi,
    slugEn: article.slugEn,
    excerptVi: article.excerptVi ?? "",
    excerptEn: article.excerptEn,
    contentVi: article.contentVi,
    contentEn: article.contentEn,
    faqsVi: article.faqsVi,
    faqsEn: article.faqsEn,
    images: article.images,
  }
}

export function PostEditForm({ mode, article }: { mode: "new" | "edit"; article?: Article }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ArticleInput>({
    resolver: zodResolver(articleInputSchema),
    defaultValues: article ? valuesFromArticle(article) : emptyValues(),
  })

  const onSubmit: SubmitHandler<ArticleInput> = async (data) => {
    const result = mode === "new" ? await createArticleAction(data) : await updateArticleAction(article!.id, data)

    if (!result.ok) {
      toast.error(result.error)
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        if (messages?.[0]) setError(field as keyof ArticleInput, { message: messages[0] })
      }
      return
    }

    if (mode === "new") {
      toast.success("Đã tạo bài viết")
      router.push("/admin/posts")
    } else {
      toast.success("Đã lưu thay đổi")
      router.push(`/admin/posts/${result.data.id}`)
    }
    router.refresh()
  }

  async function handleDelete() {
    if (!article) return
    if (!window.confirm(`Xóa bài viết "${article.titleVi}"? Không thể hoàn tác.`)) return

    setIsDeleting(true)
    const result = await deleteArticleAction(article.id)
    if (!result.ok) {
      toast.error(result.error)
      setIsDeleting(false)
      return
    }
    toast.success("Đã xóa bài viết")
    router.push("/admin/posts")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <EditHeader
        backHref="/admin/posts"
        title={mode === "new" ? "Đăng tin mới" : article?.titleVi || "Sửa tin"}
        statusLine={
          mode === "new"
            ? "● Chưa lưu lần nào"
            : `● Cập nhật ${article!.updatedAt.toLocaleString("vi-VN")}`
        }
        saving={isSubmitting}
        saveLabel={mode === "new" ? "Đăng tin" : "Lưu thay đổi"}
        onDelete={mode === "edit" ? handleDelete : undefined}
        deleting={isDeleting}
      />

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <TextField
              label="Tiêu đề (Tiếng Việt)"
              required
              className="text-xl font-bold"
              placeholder="Nhập tiêu đề tin…"
              error={errors.titleVi?.message}
              {...register("titleVi")}
            />
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-brand-dark">
                Đường dẫn (Tiếng Việt) <span className="text-destructive">*</span>
              </span>
              <div className="flex overflow-hidden rounded-[10px] border border-[#D3E6D9]">
                <span className="flex items-center bg-[#F8FBF9] px-3.5 text-sm text-[#7A9384]">
                  /tin-tuc/
                </span>
                <input
                  className="h-10.5 flex-1 px-3 text-sm text-brand-dark outline-none"
                  {...register("slugVi")}
                />
              </div>
              {errors.slugVi && <span className="text-xs text-destructive">{errors.slugVi.message}</span>}
            </label>
            <TextareaField
              label="Tóm tắt (Tiếng Việt)"
              hint="hiện trên thẻ tin"
              rows={2}
              error={errors.excerptVi?.message}
              {...register("excerptVi")}
            />

            <div className="grid gap-4 border-t border-[#EEF4F0] pt-4 sm:grid-cols-2">
              <TextField
                label="Tiêu đề (English)"
                hint="để trống nếu chưa có trang tiếng Anh"
                error={errors.titleEn?.message}
                {...register("titleEn")}
              />
              <TextField
                label="Đường dẫn (English)"
                hint="để trống nếu chưa có trang tiếng Anh"
                error={errors.slugEn?.message}
                {...register("slugEn")}
              />
              <TextareaField
                label="Tóm tắt (English)"
                rows={2}
                className="sm:col-span-2"
                error={errors.excerptEn?.message}
                {...register("excerptEn")}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Nội dung (Tiếng Việt)</h2>
            <Controller
              control={control}
              name="contentVi"
              render={({ field }) => (
                <RichTextEditor
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Nội dung bài viết…"
                  locale="vi"
                />
              )}
            />
            {errors.contentVi && <span className="text-xs text-destructive">{errors.contentVi.message}</span>}
          </div>

          <div className="flex flex-col gap-2 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Nội dung (English)</h2>
            <Controller
              control={control}
              name="contentEn"
              render={({ field }) => (
                <RichTextEditor value={field.value ?? ""} onChange={field.onChange} locale="en" />
              )}
            />
          </div>

          <div className="flex flex-col gap-6 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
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
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Chuyên mục</h2>
            <div className="flex flex-col gap-2">
              {articleCategoryDefinitions.map((c) => (
                <label
                  key={c.code}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-[10px] px-3 py-2.5 text-sm font-semibold text-brand-dark",
                    "has-[:checked]:border-2 has-[:checked]:border-primary has-[:checked]:bg-[#F4FAF6] border border-[#D3E6D9]"
                  )}
                >
                  <input type="radio" value={c.code} className="accent-primary" {...register("category")} />
                  {c.name.vi}
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[14px] border border-[#E1ECE4] bg-white p-5">
            <h2 className="text-[17px] font-bold text-brand-dark">Ảnh</h2>
            <p className="-mt-2 text-xs text-[#7A9384]">Ảnh đầu tiên là ảnh bìa (danh sách tin, ảnh chia sẻ).</p>
            <Controller
              control={control}
              name="images"
              render={({ field }) => {
                // RHF types this from the zod *input*; the form always holds already-validated
                // (output-shaped) images, never a raw unparsed one.
                const images = (field.value ?? []) as StoredImage[]
                return (
                  <ImageGalleryInput
                    folder="articles"
                    value={toGalleryImages(images)}
                    onChange={(update) => field.onChange(toStoredImages(update(toGalleryImages(images))))}
                  />
                )
              }}
            />
          </div>

          <div className="flex flex-col gap-2 rounded-[14px] border border-[#E1ECE4] bg-white p-5 text-sm text-[#4B6354]">
            <h2 className="text-[17px] font-bold text-brand-dark">Ghi chú</h2>
            <p>
              Bài viết chỉ có trang tiếng Anh khi cả tiêu đề và đường dẫn tiếng Anh đều được nhập —
              để trống cả hai nếu chưa có bản dịch.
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
  hint,
  error,
  rows = 3,
  className,
  ...props
}: {
  label: string
  hint?: string
  error?: string
  rows?: number
  className?: string
} & React.ComponentProps<"textarea">) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[13px] font-bold text-brand-dark">
        {label}
        {hint && <span className="font-normal text-[#7A9384]"> — {hint}</span>}
      </span>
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
