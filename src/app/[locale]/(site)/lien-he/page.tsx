import {
  HeadsetIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"
import { getTranslations } from "next-intl/server"

import { ContactForm } from "@/components/contact/contact-form"
import { MapEmbed } from "@/components/contact/map-embed"
import { OfficeCard } from "@/components/contact/office-card"
import { JsonLd } from "@/components/seo/json-ld"
import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import type { FaqItem } from "@/types/common"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata, faqJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

/** Not translated: proper names stay the same across locales. */
const DEPARTMENT_NAMES = [
  { name: "Dương Thanh Hải" },
  { name: "Dương Thanh Hải" },
  { name: "Đặng Trần Duy" },
]

export async function generateMetadata() {
  const t = await getTranslations("ContactPage")
  return createMetadata({
    locale: await getTypedLocale(),
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription", { name: siteConfig.name }),
    path: "/lien-he",
  })
}

export default async function ContactPage() {
  const t = await getTranslations("ContactPage")
  const tNav = await getTranslations("Nav")

  const channels = [
    {
      icon: PhoneIcon,
      label: t("channelHotline"),
      value: siteConfig.contact.hotline,
      href: siteConfig.contact.hotlineHref,
      iconClass: "bg-gold text-gold-foreground",
      valueClass: "text-lg text-primary",
    },
    {
      icon: HeadsetIcon,
      label: t("channelZalo"),
      value: siteConfig.contact.zalo,
      href: siteConfig.contact.zaloHref,
      iconClass: "bg-zalo text-zalo-foreground",
      valueClass: "text-sm font-bold text-brand-dark",
      iconIsZaloBadge: true,
    },
    {
      icon: MailIcon,
      label: t("channelEmail"),
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      iconClass: "bg-accent text-primary",
      valueClass: "text-sm font-bold text-brand-dark",
    }
  ]

  const departmentIcons = [UsersIcon, HeadsetIcon, ShieldCheckIcon]
  const departments = departmentIcons.map((icon, i) => ({
    icon,
    name: t(`departments.${i}.name`),
    desc: t(`departments.${i}.desc`, { person: DEPARTMENT_NAMES[i].name }),
  }))

  const faqs: FaqItem[] = [
    { question: t("faqQuoteTime"), answer: t("faqQuoteTimeAnswer") },
    { question: t("faqSiteSurvey"), answer: t("faqSiteSurveyAnswer", { name: siteConfig.name }) },
    { question: t("faqRentalPrep"), answer: t("faqRentalPrepAnswer", { name: siteConfig.name }) },
    { question: t("faqWarranty"), answer: t("faqWarrantyAnswer", { months: siteConfig.warrantyMonths }) },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("contact"), path: "/lien-he" },
        ]}
        eyebrow={tNav("contact")}
        title={t("heroTitle", { name: siteConfig.name })}
        description={t("heroDescription")}
        image={{ src: "/brand/site/truck-crane-site.jpg" }}
      />

      <section aria-label={t("mapSectionLabel")} className="relative flex flex-col gap-8">
        <div className="relative flex h-[380px] items-center overflow-hidden md:h-135">
          <MapEmbed
            address={siteConfig.contact.address}
            className="absolute inset-0 size-full border-0"
          />
          <div className="relative container-page">
            <OfficeCard />
          </div>
        </div>

        <div className="container-page">
          <ul className="relative z-10 -mt-20 grid grid-cols-2 gap-3 rounded-2xl border border-input bg-card p-4 shadow-[0_18px_44px_rgba(0,50,97,.14)] md:p-5 lg:grid-cols-3">
            {channels.map(({ icon: Icon, label, value, href, iconClass, valueClass, iconIsZaloBadge }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg p-2">
                  <span
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-full",
                      iconClass
                    )}
                  >
                    {iconIsZaloBadge ? (
                      <span className="text-xs font-extrabold">Zalo</span>
                    ) : (
                      <Icon className="size-5" aria-hidden />
                    )}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className={cn("font-bold", valueClass)}>{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page flex flex-col gap-16 py-16">
        <section aria-labelledby="form-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("formEyebrow")}
            </span>
            <h2 id="form-title" className="text-2xl font-bold md:text-[2rem]">
              {t("formTitle")}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-5 rounded-2xl border border-input p-6 md:p-8">
              <ContactForm />
            </div>

            <div className="flex flex-col gap-5 self-start rounded-2xl bg-brand-dark p-6 text-brand-dark-foreground md:p-8">
              <h2 className="text-xl font-bold text-brand-dark-foreground">{t("departmentsTitle")}</h2>
              <p className="text-sm text-brand-dark-foreground/70">{t("departmentsDescription")}</p>
              <ul className="flex flex-col gap-4">
                {departments.map(({ icon: Icon, name, desc }, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 rounded-[14px] border border-white/10 bg-white/5 p-3.5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-hover text-primary-foreground">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="flex-1">
                      <strong className="block text-sm">{name}</strong>
                      <span className="hidden text-xs text-brand-dark-foreground/70 sm:block">{desc}</span>
                    </div>
                    <a
                      href={siteConfig.contact.hotlineHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("callDepartmentLabel", { name })}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground"
                    >
                      <PhoneIcon className="size-4.5" aria-hidden />
                    </a>
                    <a
                      href={siteConfig.contact.zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("zaloDepartmentLabel", { name })}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-zalo text-[11px] font-extrabold text-zalo-foreground"
                    >
                      {t("zaloBadge")}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className="grid gap-8 rounded-2xl bg-surface p-6 md:p-8 lg:grid-cols-[1fr_1.4fr]"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("faqEyebrow")}
            </span>
            <h2 id="faq-title" className="text-2xl font-bold md:text-[2rem]">
              {t("faqTitle")}
            </h2>
          </div>
          <div className="flex flex-col divide-y">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-brand-dark marker:content-none">
                  {faq.question}
                  <span aria-hidden className="shrink-0 text-lg text-primary group-open:hidden">
                    +
                  </span>
                  <span aria-hidden className="hidden shrink-0 text-lg text-primary group-open:inline">
                    ⌄
                  </span>
                </summary>
                <p className="pt-2 text-sm text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <JsonLd data={faqJsonLd(faqs)} />
    </>
  )
}
