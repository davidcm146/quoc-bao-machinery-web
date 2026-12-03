import { Link } from "@/i18n/navigation"
import { Fragment, type ReactNode } from "react"
import { useTranslations } from "next-intl"

import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"
import type { PageLink } from "@/types/seo"

/**
 * Green page banner used at the top of every inner page (design-spec §4
 * "PageHeader"): dotted texture, two decorative circles (one with a slowly
 * spinning dashed ring), breadcrumb, eyebrow, H1, description, optional
 * actions/chips slots.
 */
export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  actions,
  chips,
}: {
  breadcrumb: PageLink[]
  eyebrow: string
  title: string
  description?: string
  actions?: ReactNode
  chips?: ReactNode
}) {
  const t = useTranslations("PageHeader")
  return (
    <section aria-label={t("pageTitleLabel")} className="relative overflow-hidden bg-primary-deep page-header-dots">
      <svg
        aria-hidden
        viewBox="0 0 560 560"
        className="pointer-events-none absolute -top-[200px] -right-[150px] size-[560px]"
      >
        <circle cx="280" cy="280" r="230" className="fill-primary" />
        <circle
          cx="280"
          cy="280"
          r="264"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
          strokeDasharray="6 14"
          className="animate-spin-slow origin-center opacity-65"
        />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -bottom-[110px] -left-[70px] size-[200px]"
      >
        <circle cx="100" cy="100" r="90" className="fill-primary opacity-70" />
      </svg>

      <div className="relative container-page flex flex-col gap-5 py-6 pb-12">
        <nav aria-label={t("breadcrumbLabel")} className="text-sm text-on-dark-muted">
          <ol className="m-0 flex flex-wrap gap-2 p-0">
            {breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1
              return (
                <Fragment key={item.path}>
                  <li>
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-white">
                        {item.name}
                      </span>
                    ) : (
                      <Link href={item.path} className="text-on-dark-muted hover:text-white">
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

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex max-w-3xl flex-col gap-3">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
              {eyebrow}
            </span>
            {/* One H1 per page */}
            <h1 className="text-[1.6rem] leading-tight font-bold tracking-tight text-white md:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="text-base leading-relaxed text-on-dark md:text-[17px]">{description}</p>
            )}
            {chips && <ul className="mt-1 flex flex-wrap gap-2 text-sm">{chips}</ul>}
          </div>
          {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
        </div>
      </div>

      <JsonLd data={breadcrumbJsonLd(breadcrumb)} />
    </section>
  )
}

/** One pill item for the `chips` slot, e.g. "✓ Thuê tối thiểu 7 ngày". */
export function PageHeaderChip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-white/28 bg-white/12 px-3 py-1.5 font-semibold text-white">
      {children}
    </li>
  )
}
