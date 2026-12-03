"use client"

import { useState } from "react"
import { XIcon } from "lucide-react"

import { DashedAddButton } from "@/components/admin/dashed-add-button"
import { parseSpecRows, serializeSpecRows, type SpecRow } from "@/lib/specs"
import type { FaqItem } from "@/types/common"

/**
 * Repeatable-field editors shared by the product and article admin forms
 * (faqs_vi/faqs_en, specifications). Each is a plain controlled `value`/`onChange`
 * component, wired into react-hook-form via `Controller`. Images and videos have
 * their own upload-aware editors (@/components/admin/media).
 */

export function FaqListEditor({
  value,
  onChange,
  addLabel = "Thêm câu hỏi",
}: {
  value: FaqItem[]
  onChange: (value: FaqItem[]) => void
  addLabel?: string
}) {
  function update(index: number, patch: Partial<FaqItem>) {
    onChange(value.map((item, i) => (i === index ? { ...item, ...patch } : item)))
  }
  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index))
  }
  return (
    <div className="flex flex-col gap-2.5">
      {value.map((faq, index) => (
        <div key={index} className="flex flex-col gap-2 rounded-[10px] border border-[#D3E6D9] p-3.5">
          <div className="flex items-center gap-2">
            <input
              value={faq.question}
              onChange={(e) => update(index, { question: e.target.value })}
              placeholder="Câu hỏi"
              className="h-10 flex-1 rounded-[10px] border border-[#D3E6D9] px-3 text-sm font-semibold text-brand-dark outline-none focus-visible:border-primary"
            />
            <button
              type="button"
              aria-label="Xóa câu hỏi"
              onClick={() => remove(index)}
              className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-[#D3E6D9]"
            >
              <XIcon className="size-4 text-[#4B6354]" aria-hidden />
            </button>
          </div>
          <textarea
            value={faq.answer}
            onChange={(e) => update(index, { answer: e.target.value })}
            rows={2}
            placeholder="Câu trả lời…"
            className="rounded-[10px] border border-[#D3E6D9] p-2.5 text-sm outline-none focus-visible:border-primary"
          />
        </div>
      ))}
      <DashedAddButton label={addLabel} onClick={() => onChange([...value, { question: "", answer: "" }])} />
    </div>
  )
}

/**
 * Table editor for `specifications_vi` / `specifications_en`: each row is one
 * spec line, stored as "Label: Value" text (see `@/lib/specs`) — the table the
 * admin edits is the table the public product page renders.
 *
 * `rows` is local state, seeded once from `value` and not re-derived from it on
 * every render: `serializeSpecRows` drops a row with no label yet, so if the
 * displayed rows came straight from re-parsing the serialized `onChange` value,
 * a freshly added (still-empty) row would vanish the instant it appeared.
 */
export function SpecListEditor({ value, onChange }: { value: string | null; onChange: (value: string) => void }) {
  const [rows, setRows] = useState<SpecRow[]>(() => parseSpecRows(value))

  function commit(next: SpecRow[]) {
    setRows(next)
    onChange(serializeSpecRows(next))
  }
  function update(index: number, patch: Partial<SpecRow>) {
    commit(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  }
  function remove(index: number) {
    commit(rows.filter((_, i) => i !== index))
  }
  return (
    <div className="flex flex-col gap-2.5">
      {rows.length > 0 && (
        <div className="overflow-hidden rounded-[10px] border border-[#D3E6D9]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FBF9] text-xs font-bold text-[#4B6354]">
                <th className="p-2.5 text-left">Thông số</th>
                <th className="p-2.5 text-left">Giá trị</th>
                <th className="w-11 p-2.5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="border-t border-[#D3E6D9]">
                  <td className="p-1.5">
                    <input
                      value={row.label}
                      onChange={(e) => update(index, { label: e.target.value })}
                      placeholder="VD: Công suất động cơ"
                      className="h-9.5 w-full rounded-[8px] border border-[#D3E6D9] px-2.5 text-sm outline-none focus-visible:border-primary"
                    />
                  </td>
                  <td className="p-1.5">
                    <input
                      value={row.value}
                      onChange={(e) => update(index, { value: e.target.value })}
                      placeholder="VD: 1.5 kW"
                      className="h-9.5 w-full rounded-[8px] border border-[#D3E6D9] px-2.5 text-sm outline-none focus-visible:border-primary"
                    />
                  </td>
                  <td className="p-1.5 text-center">
                    <button
                      type="button"
                      aria-label="Xóa thông số"
                      onClick={() => remove(index)}
                      className="flex size-8 items-center justify-center rounded-[8px] border border-[#D3E6D9]"
                    >
                      <XIcon className="size-4 text-[#4B6354]" aria-hidden />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <DashedAddButton
        label="Thêm thông số"
        // Not `commit`: an empty-label row serializes to nothing, so propagating
        // now would be a no-op — it only reaches the form once a label is typed.
        onClick={() => setRows([...rows, { label: "", value: "" }])}
      />
    </div>
  )
}
