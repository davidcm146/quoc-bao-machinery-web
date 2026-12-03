import { getArticleCategoryByCode } from "@/features/articles/categories"
import type { ArticleCategory } from "@/features/articles/schema"
import { useTypedLocale } from "@/i18n/get-locale"
import { cn } from "@/lib/utils"

/** design-spec §1 "Nhãn tin": one background/text pair per news category. */
const STYLE_BY_CATEGORY: Record<ArticleCategory, string> = {
  PRODUCT: "bg-accent text-primary-deep",
  EVENT: "bg-[#FEF3C7] text-[#7A4B00]",
  PROJECT: "bg-[#E3EEFF] text-[#1D4683]",
}

export function NewsCategoryBadge({ category }: { category: ArticleCategory }) {
  const locale = useTypedLocale()
  const label = getArticleCategoryByCode(category)?.name[locale] ?? category

  return (
    <span
      className={cn(
        "w-fit rounded-md px-2 py-1 text-xs font-bold whitespace-nowrap",
        STYLE_BY_CATEGORY[category]
      )}
    >
      {label}
    </span>
  )
}
