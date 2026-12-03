"use client"

import { useEffect, useRef, useState } from "react"
import { SearchIcon } from "lucide-react"

import { searchProductsAction, type ProductSearchResult } from "@/features/products/actions"

/** Small search popover for the article content editor's "+ Sản phẩm" embed button. */
export function ProductPicker({
  onPick,
  onClose,
}: {
  onPick: (product: ProductSearchResult) => void
  onClose: () => void
}) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<ProductSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const q = query.trim()
    if (!q) return

    const timeout = setTimeout(async () => {
      const result = await searchProductsAction(q)
      setLoading(false)
      if (result.ok) {
        setResults(result.data)
        setError(null)
      } else {
        setError(result.error)
      }
    }, 300)
    return () => clearTimeout(timeout)
  }, [query])

  function handleQueryChange(next: string) {
    setQuery(next)
    if (!next.trim()) {
      setResults([])
      setError(null)
      setLoading(false)
    } else {
      setLoading(true)
    }
  }

  return (
    <div className="absolute top-full left-0 z-20 mt-1.5 w-80 rounded-[10px] border border-[#D3E6D9] bg-white p-3 shadow-[0_18px_44px_rgba(15,61,35,.12)]">
      <div className="flex items-center gap-2 rounded-[10px] border border-[#D3E6D9] px-2.5">
        <SearchIcon className="size-4 shrink-0 text-[#7A9384]" aria-hidden />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Tìm sản phẩm theo tên…"
          className="h-9.5 flex-1 text-sm text-brand-dark outline-none"
        />
      </div>

      <div className="mt-2 max-h-56 overflow-y-auto">
        {loading && <p className="p-2 text-xs text-[#7A9384]">Đang tìm…</p>}
        {error && <p className="p-2 text-xs text-destructive">{error}</p>}
        {!loading && !error && query.trim() && results.length === 0 && (
          <p className="p-2 text-xs text-[#7A9384]">Không tìm thấy sản phẩm nào.</p>
        )}
        {results.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onPick(product)}
            className="flex w-full items-center rounded-md px-2.5 py-2 text-left text-sm font-semibold text-brand-dark hover:bg-[#F4FAF6]"
          >
            {product.name}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-1.5 w-full rounded-md py-1.5 text-center text-xs font-semibold text-[#7A9384] hover:bg-[#F4FAF6]"
      >
        Đóng
      </button>
    </div>
  )
}
