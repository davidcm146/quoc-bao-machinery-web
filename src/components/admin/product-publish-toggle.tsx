"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"

import { Spinner } from "@/components/ui/spinner"
import { setProductPublishedAction } from "@/features/products/actions"
import { cn } from "@/lib/utils"

/** Quick show/hide toggle next to the Edit button on the Admin products list. */
export function ProductPublishToggle({ id, published }: { id: string; published: boolean }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function toggle() {
    startTransition(async () => {
      const result = await setProductPublishedAction(id, !published)
      if (!result.ok) {
        toast.error(result.error)
        return
      }
      toast.success(published ? "Đã ẩn sản phẩm" : "Đã hiện sản phẩm")
      router.refresh()
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={isPending}
      title={published ? "Bấm để ẩn khỏi website" : "Bấm để hiện lại trên website"}
      className={cn(
        "inline-flex h-6 w-fit items-center gap-1 rounded-full px-2.5 text-xs font-bold whitespace-nowrap disabled:opacity-60",
        published ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#EEF1EF] text-[#55625A]"
      )}
    >
      {isPending && <Spinner aria-hidden className="size-3" />}
      {published ? "Đang hiện" : "Đã ẩn"}
    </button>
  )
}
