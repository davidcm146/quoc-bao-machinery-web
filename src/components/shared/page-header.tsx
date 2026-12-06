import { Link } from "@/i18n/navigation"
import { Fragment, type ReactNode } from "react"
import { useTranslations } from "next-intl"

import { JsonLd } from "@/components/seo/json-ld"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { breadcrumbJsonLd } from "@/lib/seo"
import type { PageLink } from "@/types/seo"

/**
 * Page banner used at the top of every inner page (design-spec "Banner trang con"):
 * a real photo with a light `banner-overlay` wash, centered breadcrumb/eyebrow/H1/
 * description, optional actions/chips slots.
 */
export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  image,
  actions,
  chips,
}: {
  breadcrumb: PageLink[]
  eyebrow?: string
  title: string
  description?: string
  image: { src: string; alt?: string }
  actions?: ReactNode
  chips?: ReactNode
}) {
  const t = useTranslations("PageHeader")
  return (
    <section aria-label={t("pageTitleLabel")} className="relative h-90 overflow-hidden">
      <ImagePlaceholder
        label={image.alt ?? ""}
        src={image.src}
        sizes="100vw"
        priority
        className="absolute inset-0 size-full rounded-none"
      />
      <span aria-hidden className="absolute inset-0 bg-banner-overlay/90" />

      <div className="relative container-page flex h-full flex-col items-center justify-center gap-3.5 py-8 text-center">
        <nav aria-label={t("breadcrumbLabel")} className="text-sm text-[#4B5763]">
          <ol className="m-0 flex flex-wrap justify-center gap-2 p-0">
            {breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1
              return (
                <Fragment key={item.path}>
                  <li>
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-primary">
                        {item.name}
                      </span>
                    ) : (
                      <Link href={item.path} className="hover:text-primary">
                        {item.name}
                      </Link>
                    )}
                    {!isLast && " ›"}
                  </li>
                </Fragment>
              )
            })}
          </ol>
        </nav>

        {eyebrow && (
          <span className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{eyebrow}</span>
        )}
        {/* One H1 per page */}
        <h1 className="max-w-3xl text-[1.75rem] leading-tight font-extrabold tracking-tight text-primary uppercase md:text-[2.625rem]">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-base leading-relaxed text-[#3D4854] md:text-[17px]">{description}</p>
        )}
        {chips && <ul className="mt-1 flex flex-wrap justify-center gap-2 text-sm">{chips}</ul>}
        {actions && <div className="mt-1 flex flex-wrap justify-center gap-2.5">{actions}</div>}
      </div>

      <JsonLd data={breadcrumbJsonLd(breadcrumb)} />
    </section>
  )
}

/** One pill item for the `chips` slot, e.g. "✓ Thuê tối thiểu 7 ngày". */
export function PageHeaderChip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-primary/25 bg-white/70 px-3 py-1.5 font-semibold text-primary">
      {children}
    </li>
  )
}
