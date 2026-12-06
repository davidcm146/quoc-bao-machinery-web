import { getTranslations } from "next-intl/server"

import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata } from "@/lib/seo"

export async function generateMetadata() {
  const t = await getTranslations("WarrantyPolicyPage")
  return createMetadata({
    locale: await getTypedLocale(),
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription", { name: siteConfig.name }),
    path: "/chinh-sach-bao-hanh",
  })
}

export default async function WarrantyPolicyPage() {
  const t = await getTranslations("WarrantyPolicyPage")
  const tNav = await getTranslations("Nav")
  const tFooter = await getTranslations("Footer")

  const sections = [
    { title: t("sections.0.title"), body: t("sections.0.body") },
    { title: t("sections.1.title"), body: t("sections.1.body", { months: siteConfig.warrantyMonths }) },
    { title: t("sections.2.title"), body: t("sections.2.body") },
    { title: t("sections.3.title"), body: t("sections.3.body") },
    { title: t("sections.4.title"), body: t("sections.4.body") },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tFooter("policyWarranty"), path: "/chinh-sach-bao-hanh" },
        ]}
        eyebrow={t("eyebrow")}
        title={tFooter("policyWarranty")}
        image={{ src: "/brand/site/factory-exterior.jpg" }}
      />

      <div className="container-page flex flex-col gap-5 py-16">
        <div className="flex flex-col gap-6 text-base leading-relaxed text-foreground/80">
          {sections.map((section, index) => (
            <section key={index} className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
