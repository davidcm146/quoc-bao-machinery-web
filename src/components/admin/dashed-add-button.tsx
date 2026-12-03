/** "+ Thêm dòng/câu hỏi/ảnh…" dashed action button used across repeatable-field groups. */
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
