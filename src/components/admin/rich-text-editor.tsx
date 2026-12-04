"use client"

import { useRef, useState } from "react"
import { EditorContent, useEditor } from "@tiptap/react"
import { Image } from "@tiptap/extension-image"
import { Placeholder } from "@tiptap/extension-placeholder"
import { Table } from "@tiptap/extension-table"
import { TableCell } from "@tiptap/extension-table-cell"
import { TableHeader } from "@tiptap/extension-table-header"
import { TableRow } from "@tiptap/extension-table-row"
import { StarterKit } from "@tiptap/starter-kit"
import {
  BoldIcon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  PackageIcon,
  QuoteIcon,
  SquarePlayIcon,
  TableIcon,
  VideoIcon,
} from "lucide-react"
import { toast } from "sonner"

import { ProductPicker } from "@/components/admin/product-picker"
import { ProductEmbed, VideoEmbed } from "@/components/admin/rich-text-nodes"
import type { ProductSearchResult } from "@/features/products/actions"
import { uploadKinds } from "@/lib/storage/rules"
import { uploadFile } from "@/lib/storage/upload"
import { cn } from "@/lib/utils"

const IMAGE_ACCEPT = Object.keys(uploadKinds.image.types).join(",")
const VIDEO_ACCEPT = Object.keys(uploadKinds.video.types).join(",")

/** Parses a YouTube URL into its embeddable `/embed/VIDEO_ID` form, or null if it isn't one. */
function youtubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  )
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

/** `javascript:`/`data:` etc. would execute when the link is clicked or the HTML is re-parsed. */
function isSafeHref(url: string): boolean {
  return /^(https?:|mailto:|\/)/i.test(url.trim())
}

/**
 * Real rich-text editor for `contentVi`/`contentEn` (Admin article form). Saves
 * and loads plain HTML, so it needs no separate structured-content storage.
 */
export function RichTextEditor({
  value,
  onChange,
  placeholder,
  locale = "vi",
}: {
  value: string
  onChange: (html: string) => void
  placeholder?: string
  /** Which locale this editor instance edits (contentVi vs contentEn): picks the embedded product link's URL prefix. */
  locale?: "vi" | "en"
}) {
  const [pickingProduct, setPickingProduct] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const imageInputRef = useRef<HTMLInputElement>(null)
  // Upload progress 0–1 while a video file is uploading, null otherwise.
  const [videoProgress, setVideoProgress] = useState<number | null>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: { openOnClick: false, autolink: true } }),
      Image,
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder: placeholder ?? "Nội dung bài viết…" }),
      VideoEmbed,
      ProductEmbed,
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class:
          "h-100 overflow-y-auto p-5.5 text-[15px] leading-relaxed text-[#3D5446] outline-none " +
          "[&_h2]:mt-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark " +
          "[&_h3]:mt-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-brand-dark " +
          "[&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 " +
          "[&_blockquote]:my-2 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-3 [&_blockquote]:italic " +
          "[&_a]:text-primary [&_a]:underline " +
          "[&_table]:my-2 [&_table]:border-collapse [&_td]:border [&_td]:border-[#D3E6D9] [&_td]:p-2 [&_th]:border [&_th]:border-[#D3E6D9] [&_th]:bg-[#F8FBF9] [&_th]:p-2 " +
          "[&_img]:my-2 [&_img]:max-w-full [&_img]:rounded-lg [&_video]:my-2 [&_video]:max-h-96 [&_video]:bg-black",
      },
    },
  })

  if (!editor) return null

  function handleLink() {
    if (!editor) return
    const previousUrl = (editor.getAttributes("link").href as string | undefined) ?? "https://"
    const url = window.prompt("Nhập URL liên kết (để trống để bỏ liên kết)", previousUrl)
    if (url === null) return
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run()
      return
    }
    if (!isSafeHref(url)) {
      window.alert("Link không hợp lệ: chỉ chấp nhận http(s)://, mailto: hoặc đường dẫn nội bộ (/...)")
      return
    }
    if (editor.state.selection.empty) {
      // A structured node, not an HTML string: TipTap would otherwise parse a
      // raw `<a href="${url}">` as markup, letting the "URL" break out of the
      // attribute and inject arbitrary content.
      editor
        .chain()
        .focus()
        .insertContent({ type: "text", text: url, marks: [{ type: "link", attrs: { href: url } }] })
        .run()
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
    }
  }

  /** Opens the file picker — same upload flow as the cover-image gallery, not a pasted URL. */
  function handleImage() {
    imageInputRef.current?.click()
  }

  async function handleImageFileSelected(file: File) {
    if (!editor) return
    setUploadingImage(true)
    const result = await uploadFile(file, { folder: "articles", kind: "image" })
    setUploadingImage(false)
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    const alt = window.prompt("Mô tả ảnh (alt)") ?? ""
    editor.chain().focus().setImage({ src: result.file.url, alt }).run()
  }

  /** Uploads an MP4/WebM to R2 and inserts it as a <video> player in the content. */
  async function handleVideoFileSelected(file: File) {
    if (!editor) return
    setVideoProgress(0)
    const result = await uploadFile(file, { folder: "articles", kind: "video", onProgress: setVideoProgress })
    setVideoProgress(null)
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    editor.chain().focus().insertContent({ type: "videoEmbed", attrs: { src: result.file.url, embedUrl: null } }).run()
  }

  function handleVideoLink() {
    if (!editor) return
    const src = window.prompt("Link video (YouTube hoặc URL tệp .mp4)")
    if (!src) return
    if (!isSafeHref(src)) {
      window.alert("Link video không hợp lệ: chỉ chấp nhận http(s)://")
      return
    }
    editor.chain().focus().insertContent({ type: "videoEmbed", attrs: { src, embedUrl: youtubeEmbedUrl(src) } }).run()
  }

  function handleTable() {
    editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
  }

  function handlePickProduct(product: ProductSearchResult) {
    editor
      ?.chain()
      .focus()
      .insertContent({
        type: "productEmbed",
        attrs: { slug: product.slug, categorySlug: product.categorySlug, name: product.name, locale },
      })
      .run()
    setPickingProduct(false)
  }

  return (
    <div className="flex flex-col gap-0 overflow-visible rounded-[10px] border border-[#E1ECE4]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E1ECE4] bg-[#F8FBF9] p-2">
        {([2, 3] as const).map((level) => (
          <button
            key={level}
            type="button"
            aria-pressed={editor.isActive("heading", { level })}
            onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
            className={cn(
              "flex h-8 items-center rounded-md px-2 text-xs font-bold text-brand-dark hover:bg-white",
              editor.isActive("heading", { level }) && "bg-white"
            )}
          >
            H{level}
          </button>
        ))}
        <ToolIcon icon={BoldIcon} label="In đậm" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolIcon icon={ItalicIcon} label="In nghiêng" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolIcon icon={LinkIcon} label="Chèn liên kết" active={editor.isActive("link")} onClick={handleLink} />
        <ToolIcon icon={ListIcon} label="Danh sách" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()} />
        <ToolIcon icon={QuoteIcon} label="Trích dẫn" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()} />
        <span className="mx-1 h-5 w-px bg-[#E1ECE4]" aria-hidden />
        <AddBlockButton
          label={uploadingImage ? "Đang tải…" : "Ảnh"}
          icon={ImageIcon}
          onClick={handleImage}
          disabled={uploadingImage}
        />
        <input
          ref={imageInputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ""
            if (file) void handleImageFileSelected(file)
          }}
        />
        <AddBlockButton
          label={videoProgress === null ? "Video" : `Đang tải ${Math.round(videoProgress * 100)}%`}
          icon={VideoIcon}
          onClick={() => videoInputRef.current?.click()}
          disabled={videoProgress !== null}
        />
        <input
          ref={videoInputRef}
          type="file"
          accept={VIDEO_ACCEPT}
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ""
            if (file) void handleVideoFileSelected(file)
          }}
        />
        <AddBlockButton label="YouTube" icon={SquarePlayIcon} onClick={handleVideoLink} />
        <AddBlockButton label="Bảng" icon={TableIcon} onClick={handleTable} />
        <div className="relative">
          <AddBlockButton label="Sản phẩm" icon={PackageIcon} onClick={() => setPickingProduct((v) => !v)} />
          {pickingProduct && <ProductPicker onPick={handlePickProduct} onClose={() => setPickingProduct(false)} />}
        </div>
      </div>

      <EditorContent editor={editor} />
    </div>
  )
}

function ToolIcon({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof BoldIcon
  label: string
  active?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={cn("flex size-8 items-center justify-center rounded-md text-brand-dark hover:bg-white", active && "bg-white")}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  )
}

function AddBlockButton({
  label,
  icon: Icon,
  onClick,
  disabled,
}: {
  label: string
  icon: typeof ImageIcon
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-8 items-center gap-1 rounded-md border border-primary/40 bg-[#F4FAF6] px-2.5 text-xs font-bold text-primary disabled:opacity-60"
    >
      <Icon className="size-3.5" aria-hidden />+ {label}
    </button>
  )
}
