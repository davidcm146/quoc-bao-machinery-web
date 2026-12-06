import { SearchIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

/**
 * Plain GET form → /tim-kiem?q=… so search works without JavaScript and
 * matches the SearchAction declared in the WebSite JSON-LD.
 */
export function HeaderSearch({
  className,
  id = "site-search",
  autoFocus,
}: {
  className?: string
  id?: string
  autoFocus?: boolean
}) {
  const t = useTranslations("HeaderSearch")
  return (
    <form
      action="/tim-kiem"
      method="get"
      role="search"
      className={cn(
        "flex h-11 w-full items-center gap-1.5 rounded-full border border-input bg-surface py-0.5 pr-0.5 pl-4",
        className
      )}
    >
      <label htmlFor={id} className="sr-only">
        {t("label")}
      </label>
      <Input
        id={id}
        name="q"
        type="search"
        placeholder={t("placeholder")}
        autoFocus={autoFocus}
        className="h-full flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0"
      />
      <Button type="submit" size="icon" className="size-8.5 shrink-0 rounded-full" aria-label={t("submit")}>
        <SearchIcon className="size-4" />
      </Button>
    </form>
  )
}
