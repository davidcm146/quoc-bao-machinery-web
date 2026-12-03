import { Link } from "@/i18n/navigation"
import { PhoneIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/seo/json-ld"
import { FaqList } from "@/components/shared/faq-list"
import { PageHeader, PageHeaderChip } from "@/components/shared/page-header"
import { RentalCard } from "@/components/shared/rental-card"
import { SpecTable } from "@/components/shared/spec-table"
import { RentalForm } from "@/components/rental/rental-form"
import { siteConfig } from "@/config/site"
import { getRentalMachines } from "@/features/products/queries"
import { getTypedLocale } from "@/i18n/get-locale"
import type { FaqItem } from "@/types/common"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

const path = routes.rental()

export async function generateMetadata() {
  const t = await getTranslations("RentalPage")
  return createMetadata({
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription"),
    path,
  })
}

export default async function RentalPage() {
  const t = await getTranslations("RentalPage")
  const tNav = await getTranslations("Nav")
  const locale = await getTypedLocale()
  const rentalMachines = await getRentalMachines(locale)
  const availableCount = rentalMachines.filter((m) => m.rentalStatus === "AVAILABLE").length

  const steps = Array.from({ length: 4 }, (_, i) => ({
    title: t(`steps.${i}.title`),
    text: t(`steps.${i}.text`),
  }))
  const conditions = Array.from({ length: 6 }, (_, i) => ({
    label: t(`conditions.${i}.label`),
    value: t(`conditions.${i}.value`),
  }))
  const faqs: FaqItem[] = [
    { question: t("faqMinDuration"), answer: t("faqPlaceholderAnswer") },
    { question: t("faqDeposit"), answer: t("faqPlaceholderAnswer") },
    { question: t("faqPricing"), answer: t("faqPlaceholderAnswer") },
    { question: t("faqLiability"), answer: t("faqLiabilityAnswer") },
  ]
  const filterGroups = [
    { legend: t("filterMachineType"), options: Array.from({ length: 4 }, (_, i) => t(`machineTypeOptions.${i}`)) },
    { legend: t("filterStatus"), options: Array.from({ length: 2 }, (_, i) => t(`statusOptions.${i}`)) },
  ]
  const description = t("metaDescription")

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("rental"), path },
        ]}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("heroDescription")}
        chips={
          <>
            <PageHeaderChip>✓ {t("chipMinDuration")}</PageHeaderChip>
            <PageHeaderChip>✓ {t("chipDelivery")}</PageHeaderChip>
            <PageHeaderChip>✓ {t("chipSupport")}</PageHeaderChip>
          </>
        }
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="h-12 w-full bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85 sm:w-auto"
            >
              <Link href="#yeu-cau-thue">{t("ctaSendRequest")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hidden h-12 border-white/85 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              <a href={siteConfig.contact.hotlineHref}>
                <PhoneIcon data-icon="inline-start" />
                {siteConfig.contact.hotline}
              </a>
            </Button>
          </>
        }
      />

      <div className="container-page flex flex-col gap-12 py-16">
        <section aria-labelledby="quy-trinh" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("processEyebrow")}
            </span>
            <h2 id="quy-trinh" className="text-2xl font-bold md:text-[2rem]">
              {t("processTitle")}
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={index} className="flex gap-3.5 rounded-xl border p-4.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="text-base">{step.title}</strong>
                  <span className="text-sm text-muted-foreground">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
          <aside className="hidden flex-col gap-5 lg:flex">
            <section className="overflow-hidden rounded-lg border">
              <h2 className="bg-brand-dark px-4.5 py-3 text-sm font-bold text-brand-dark-foreground">
                {t("filterTitle")}
              </h2>
              <div className="flex flex-col gap-4.5 p-4.5">
                {filterGroups.map((group) => (
                  <fieldset key={group.legend} className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">{group.legend}</legend>
                    {group.options.map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4.5 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                ))}
                <Button type="button" className="h-11">
                  {t("filterSubmit")}
                </Button>
              </div>
            </section>

          </aside>

          <section aria-labelledby="danh-sach" className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 border-b-2 border-primary pb-2.5">
              <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
                <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
                {t("listReadyEyebrow")}
              </span>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 id="danh-sach" className="text-2xl font-bold md:text-[2rem]">
                  {t("listTitle")}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {t("availableCount", { count: availableCount })}
                </span>
              </div>
            </div>

            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:hidden">
              {[t("filterAll"), ...filterGroups.flatMap((g) => g.options)].map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                    index === 0
                      ? "border-primary bg-primary text-primary-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            {rentalMachines.length > 0 ? (
              <ul className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {rentalMachines.map((machine) => (
                  <li key={machine.id}>
                    <RentalCard machine={machine} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{t("noMachinesYet")}</p>
            )}
          </section>
        </div>

        <section aria-labelledby="dieu-kien" className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("conditionsEyebrow")}
            </span>
            <h2 id="dieu-kien" className="text-2xl font-bold md:text-[2rem]">
              {t("conditionsTitle")}
            </h2>
          </div>
          <SpecTable rows={conditions} stackOnMobile />
        </section>

        <section id="yeu-cau-thue" className="flex scroll-mt-20 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("formEyebrow")}
            </span>
            <h2 id="rental-form-title" className="text-2xl font-bold md:text-[2rem]">
              {t("formTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("formDescription")}</p>
          </div>
          <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-2xl border-2 border-primary p-6 md:p-7">
              <RentalForm rentalMachines={rentalMachines} />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
                <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
                {t("faqTitle")}
              </h2>
              <FaqList items={faqs} />
            </div>
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          serviceJsonLd({
            name: t("title"),
            description,
            path,
          }),
          faqJsonLd(faqs),
        ]}
      />
    </>
  )
}
