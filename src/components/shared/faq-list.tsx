import { ChevronRightIcon } from "lucide-react"

import type { FaqItem } from "@/types/common"

/** Native <details>/<summary> FAQ: answers stay in the HTML for crawlers, works without JS. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col divide-y">
      {items.map((faq) => (
        <details key={faq.question} className="group py-3">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-brand-dark">
            <ChevronRightIcon
              className="size-4 shrink-0 transition-transform group-open:rotate-90"
              aria-hidden
            />
            {faq.question}
          </summary>
          <p className="pt-2 pl-6 text-sm text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
