"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { UploadIcon, XIcon } from "lucide-react"

import { mediaUrl, uploadKinds } from "@/lib/storage/rules"
import { youtubeId, type StoredVideo } from "@/types/common"

import { useUploads } from "./use-uploads"

/** A video in the form: what gets saved (StoredVideo) plus the file URL for the preview. */
export type VideoItem = { kind: "YOUTUBE"; url: string } | { kind: "FILE"; key: string; url: string }

/** Saved videos → form state. */
export const toVideoItems = (videos: StoredVideo[]): VideoItem[] =>
  videos.map((video) => (video.kind === "FILE" ? { ...video, url: mediaUrl(video.key) } : video))

/** Form state → what the product input schema expects. */
export const toStoredVideos = (videos: VideoItem[]): StoredVideo[] =>
  videos.map((video) => (video.kind === "FILE" ? { kind: "FILE", key: video.key } : video))

const ACCEPT = Object.keys(uploadKinds.video.types).join(",")
const MAX_MB = uploadKinds.video.maxBytes / 1024 / 1024
const FORMATS = Object.values(uploadKinds.video.types).join(", ").toUpperCase()

/**
 * Product videos: a YouTube link (best for long videos: free hosting, fast player)
 * or an uploaded file sent straight to object storage.
 */
export function VideoInput({
  value,
  onChange,
  max = 10,
}: {
  value: VideoItem[]
  /** Receives an updater, so an upload finishing while typing a link never loses either. */
  onChange: (update: (videos: VideoItem[]) => VideoItem[]) => void
  max?: number
}) {
  const input = useRef<HTMLInputElement>(null)
  const [link, setLink] = useState("")
  const [linkError, setLinkError] = useState<string | null>(null)
  const { pending, start, dismiss } = useUploads({
    folder: "products",
    kind: "video",
    onUploaded: (file) => onChange((videos) => [...videos, { kind: "FILE", key: file.key, url: file.url }]),
  })

  const isFull = value.length + pending.filter((item) => !item.error).length >= max

  function addLink() {
    const url = link.trim()
    if (!youtubeId(url)) return setLinkError("Link YouTube không hợp lệ")
    if (value.some((video) => video.kind === "YOUTUBE" && youtubeId(video.url) === youtubeId(url))) {
      return setLinkError("Video này đã có trong danh sách")
    }
    onChange((videos) => [...videos, { kind: "YOUTUBE", url }])
    setLink("")
    setLinkError(null)
  }

  return (
    <div className="flex flex-col gap-2.5">
      {value.map((video, index) => (
        <div
          key={video.kind === "FILE" ? video.key : video.url}
          className="flex items-center gap-3 rounded-[10px] border border-[#EEF4F0] p-2"
        >
          {video.kind === "YOUTUBE" ? (
            <Image
              src={`https://i.ytimg.com/vi/${youtubeId(video.url)}/mqdefault.jpg`}
              alt=""
              width={96}
              height={54}
              unoptimized
              className="h-13.5 w-24 shrink-0 rounded object-cover"
            />
          ) : (
            <video
              src={video.url}
              preload="metadata"
              muted
              className="h-13.5 w-24 shrink-0 rounded bg-black"
            />
          )}
          <span className="flex-1 truncate text-sm font-semibold text-brand-dark">
            {video.kind === "YOUTUBE" ? video.url : "Tệp video đã tải lên"}
          </span>
          <button
            type="button"
            aria-label="Xóa video"
            onClick={() => onChange((videos) => videos.filter((_, i) => i !== index))}
          >
            <XIcon className="size-4 text-[#4B6354]" aria-hidden />
          </button>
        </div>
      ))}

      {pending.map((item) => (
        <div key={item.id} className="flex items-center gap-3 rounded-[10px] border border-[#D3E6D9] p-2.5">
          <div className="flex flex-1 flex-col gap-1.5">
            <span className="truncate text-xs text-[#4B6354]">{item.name}</span>
            {item.error ? (
              <span className="text-xs font-semibold text-[#B42318]">{item.error}</span>
            ) : (
              <div className="h-1.5 overflow-hidden rounded-full bg-[#EAF6EE]">
                <div
                  className="h-full bg-primary transition-[width]"
                  style={{ width: `${item.progress * 100}%` }}
                />
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label={item.error ? "Bỏ qua" : "Hủy tải lên"}
            onClick={() => dismiss(item.id)}
          >
            <XIcon className="size-4 text-[#4B6354]" aria-hidden />
          </button>
        </div>
      ))}

      {!isFull && (
        <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-1">
            <div className="flex gap-2">
              <input
                value={link}
                onChange={(event) => {
                  setLink(event.target.value)
                  setLinkError(null)
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    addLink()
                  }
                }}
                placeholder="Dán link YouTube…"
                aria-invalid={Boolean(linkError)}
                className="h-11.5 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm outline-none focus-visible:border-primary aria-invalid:border-[#F2B8B5]"
              />
              <button
                type="button"
                onClick={addLink}
                className="h-11.5 rounded-[10px] bg-primary px-4 text-sm font-bold text-white"
              >
                Thêm
              </button>
            </div>
            {linkError && <span className="text-xs font-semibold text-[#B42318]">{linkError}</span>}
          </div>
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="flex h-11.5 items-center justify-center gap-2 rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] px-4 text-sm font-semibold text-primary"
          >
            <UploadIcon className="size-4" aria-hidden />
            Chọn video · {FORMATS} · tối đa {MAX_MB} MB
          </button>
        </div>
      )}

      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        hidden
        onChange={(event) => {
          if (event.target.files) start(event.target.files)
          event.target.value = ""
        }}
      />
    </div>
  )
}
