import { Link } from "@/i18n/navigation"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { SectionHeading } from "@/components/home/section-heading"
import { routes } from "@/lib/routes"
import { revealDelay } from "@/lib/reveal"

const SERVICE_HREFS = ["/san-pham", "/lien-he", "/lien-he", routes.rental()]
const SERVICE_COUNT = 4

/** design-spec "Trang chủ" §6 "Dịch vụ của chúng tôi": 4 numbered cards, navy fill on hover. */
export function ServicesGrid() {
  const t = useTranslations("Services")
  const services = Array.from({ length: SERVICE_COUNT }, (_, i) => ({
    title: t(`items.${i}.title`),
    text: t(`items.${i}.text`),
    href: SERVICE_HREFS[i],
  }))

  return (
    <section aria-labelledby="services-title" className="container-page flex flex-col gap-11 py-14 md:py-20">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} headingId="services-title" />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <li
            key={index}
            data-reveal
            suppressHydrationWarning
            style={revealDelay(index, 80)}
            className="group relative isolate flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-7 shadow-[0_8px_24px_rgba(0,50,97,.07)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_24px_44px_rgba(0,50,97,.2)]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-y-100"
            />
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform delay-100 duration-300 ease-out group-hover:scale-x-100"
            />
            <span className="text-5xl leading-none font-extrabold text-primary transition-colors duration-300 group-hover:text-gold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3.5 text-[17px] font-extrabold text-primary transition-colors duration-300 group-hover:text-white">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-[#DDE7F2]">
              {service.text}
            </p>
            <Link
              href={service.href}
              className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-primary opacity-0 transition-opacity duration-300 group-hover:text-gold group-hover:opacity-100"
            >
              {t("linkText")}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
