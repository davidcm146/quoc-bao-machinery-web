"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ImagePlusIcon, XIcon } from "lucide-react"

import { mediaUrl, uploadKinds, type UploadFolder } from "@/lib/storage/rules"
import { cn } from "@/lib/utils"
import type { StoredImage } from "@/types/common"

import { useUploads } from "./use-uploads"

/** A gallery image in the form: what gets saved (StoredImage) plus its URL for the preview. */
export type GalleryImage = StoredImage & { url: string }

/** Saved images → form state. */
export const toGalleryImages = (images: StoredImage[]): GalleryImage[] =>
  images.map((image) => ({ ...image, url: mediaUrl(image.key) }))

/** Form state → what the product/article input schema expects. */
export const toStoredImages = (images: GalleryImage[]): StoredImage[] =>
  images.map(({ key, altVi, altEn, width, height }) => ({ key, altVi, altEn, width, height }))

const ACCEPT = Object.keys(uploadKinds.image.types).join(",")
const HINT = `${Object.values(uploadKinds.image.types).join(", ").toUpperCase()} · tối đa ${
  uploadKinds.image.maxBytes / 1024 / 1024
} MB`

/**
 * Image gallery with uploads: pick several files, see progress, drag to reorder
 * (the first image is the main one), write the alt text of each image.
 * Files go straight to object storage (src/lib/storage); the form saves the keys.
 */
export function ImageGalleryInput({
  folder,
  value,
  onChange,
  max = 30,
}: {
  folder: UploadFolder
  value: GalleryImage[]
  /** Receives an updater, so uploads finishing at the same time never overwrite each other. */
  onChange: (update: (images: GalleryImage[]) => GalleryImage[]) => void
  max?: number
}) {
  const input = useRef<HTMLInputElement>(null)
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const { pending, start, dismiss } = useUploads({
    folder,
    kind: "image",
    onUploaded: (file) =>
      onChange((images) => [
        ...images,
        { key: file.key, url: file.url, width: file.width, height: file.height, altVi: "", altEn: null },
      ]),
  })

  const update = (key: string, patch: Partial<GalleryImage>) =>
    onChange((images) => images.map((image) => (image.key === key ? { ...image, ...patch } : image)))

  const move = (from: number, to: number) =>
    onChange((images) => {
      const next = [...images]
      const [moved] = next.splice(from, 1)
      next.splice(to, 0, moved)
      return next
    })

  const remaining = max - value.length - pending.filter((item) => !item.error).length

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
        {value.map((image, index) => (
          <div
            key={image.key}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragEnd={() => setDragIndex(null)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null && dragIndex !== index) move(dragIndex, index)
              setDragIndex(null)
            }}
            className={cn("flex flex-col gap-1.5", dragIndex === index && "opacity-50")}
          >
            <div
              className={cn(
                "relative h-24 cursor-grab overflow-hidden rounded-md bg-[#F4FAF6]",
                index === 0 && "outline-2 outline-offset-2 outline-primary"
              )}
            >
              <Image
                src={image.url}
                alt={image.altVi}
                fill
                unoptimized
                sizes="200px"
                className="object-cover"
              />
              {index === 0 ? (
                <span className="absolute top-1.5 left-1.5 rounded bg-primary px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  ẢNH CHÍNH
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => move(index, 0)}
                  className="absolute bottom-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-primary"
                >
                  Đặt làm ảnh chính
                </button>
              )}
              <button
                type="button"
                aria-label="Xóa ảnh"
                onClick={() => onChange((images) => images.filter((item) => item.key !== image.key))}
                className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-white/90"
              >
                <XIcon className="size-3.5 text-[#4B6354]" aria-hidden />
              </button>
            </div>
            <input
              value={image.altVi}
              onChange={(event) => update(image.key, { altVi: event.target.value })}
              placeholder="Mô tả ảnh (bắt buộc)"
              aria-label={`Mô tả ảnh ${index + 1}`}
              aria-invalid={!image.altVi.trim()}
              className="h-8 rounded-md border border-[#D3E6D9] px-2 text-xs outline-none focus-visible:border-primary aria-invalid:border-[#F2B8B5]"
            />
          </div>
        ))}

        {pending.map((item) => (
          <div
            key={item.id}
            className="relative flex h-24 flex-col justify-end gap-1.5 rounded-md border border-[#D3E6D9] p-2"
          >
            <span className="truncate text-[11px] text-[#4B6354]">{item.name}</span>
            {item.error ? (
              <span
                title={item.error}
                className="line-clamp-3 text-[11px] leading-tight font-semibold text-[#B42318]"
              >
                {item.error}
              </span>
            ) : (
              <div className="h-1.5 overflow-hidden rounded-full bg-[#EAF6EE]">
                <div
                  className="h-full bg-primary transition-[width]"
                  style={{ width: `${item.progress * 100}%` }}
                />
              </div>
            )}
            <button
              type="button"
              aria-label={item.error ? "Bỏ qua" : "Hủy tải lên"}
              onClick={() => dismiss(item.id)}
              className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-white"
            >
              <XIcon className="size-3.5 text-[#4B6354]" aria-hidden />
            </button>
          </div>
        ))}

        {remaining > 0 && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="border-1.5 flex h-24 flex-col items-center justify-center gap-1 rounded-md border-dashed border-primary bg-[#F4FAF6] text-xs font-bold text-primary"
          >
            <ImagePlusIcon className="size-5" aria-hidden />
            Tải ảnh lên
          </button>
        )}
      </div>

      <span className="text-xs text-[#7A9384]">{HINT}</span>
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        multiple
        hidden
        onChange={(event) => {
          if (event.target.files) start(Array.from(event.target.files).slice(0, remaining))
          event.target.value = ""
        }}
      />
    </div>
  )
}
