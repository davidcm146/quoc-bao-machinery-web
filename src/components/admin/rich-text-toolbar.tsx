import { BoldIcon, ItalicIcon, LinkIcon, ListIcon, QuoteIcon } from "lucide-react"

/**
 * Static toolbar matching the Lexical editor chrome in the design (design-spec
 * §4/§5 "Nội dung" / "Mô tả sản phẩm"). Buttons are visual only — wiring a
 * real rich-text editor is a later, separate task.
 */
export function RichTextToolbar({
  blocks = ["Ảnh", "Video", "Bảng", "Sản phẩm", "Hỏi đáp"],
}: {
  blocks?: string[]
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-[#E1ECE4] bg-[#F8FBF9] p-2">
      {["H2", "H3"].map((label) => (
        <button
          key={label}
          type="button"
          className="flex h-8 items-center rounded-md px-2 text-xs font-bold text-brand-dark hover:bg-white"
        >
          {label}
        </button>
      ))}
      <ToolIcon icon={BoldIcon} label="In đậm" />
      <ToolIcon icon={ItalicIcon} label="In nghiêng" />
      <ToolIcon icon={LinkIcon} label="Chèn liên kết" />
      <ToolIcon icon={ListIcon} label="Danh sách" />
      <ToolIcon icon={QuoteIcon} label="Trích dẫn" />
      <span className="mx-1 h-5 w-px bg-[#E1ECE4]" aria-hidden />
      {blocks.map((label) => (
        <button
          key={label}
          type="button"
          className="flex h-8 items-center rounded-md border border-primary/40 bg-[#F4FAF6] px-2.5 text-xs font-bold text-primary"
        >
          + {label}
        </button>
      ))}
    </div>
  )
}

function ToolIcon({ icon: Icon, label }: { icon: typeof BoldIcon; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="flex size-8 items-center justify-center rounded-md text-brand-dark hover:bg-white"
    >
      <Icon className="size-4" aria-hidden />
    </button>
  )
}

/** "+ Thêm dòng/câu hỏi" dashed action button used across repeatable-field groups. */
export function DashedAddButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-9 rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] text-sm font-bold text-primary"
    >
      + {label}
    </button>
  )
}
