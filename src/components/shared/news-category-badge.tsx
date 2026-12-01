import { ARTICLE_CATEGORY_LABEL, type ArticleCategory } from "@/features/articles/schema"
import { cn } from "@/lib/utils"

/** design-spec §1 "Nhãn tin": one background/text pair per news category. */
const STYLE_BY_CATEGORY: Record<ArticleCategory, string> = {
  "tin-san-pham": "bg-accent text-primary-deep",
  "tin-su-kien": "bg-[#FEF3C7] text-[#7A4B00]",
  "tin-du-an": "bg-[#E3EEFF] text-[#1D4683]",
}

export function NewsCategoryBadge({ category }: { category: ArticleCategory }) {
  return (
    <span
      className={cn(
        "w-fit rounded-md px-2 py-1 text-xs font-bold whitespace-nowrap",
        STYLE_BY_CATEGORY[category]
      )}
    >
      {ARTICLE_CATEGORY_LABEL[category]}
    </span>
  )
}
