import { Link } from "@/i18n/navigation"
import { getTranslations } from "next-intl/server"

import { ValueCarousel } from "@/components/about/value-carousel"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { PageHeader } from "@/components/shared/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getProductCategories } from "@/features/products/categories"
import { siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata } from "@/lib/seo"
import { routes } from "@/lib/routes"

const CAPABILITY_IMAGES = [
  "/brand/site/daf-day-assembly.jpg",
  "/brand/site/belt-filter-press-alt.jpg",
  "/brand/site/screw-press-tv20.jpg",
  "/brand/site/maintenance-service.jpg",
]
const CAPABILITY_CATEGORY_CODES = ["SUPER_SHALLOW_DAF", "BELT_FILTER_PRESS", "MULTI_DISC_SCREW_PRESS", null] as const

export async function generateMetadata() {
  const t = await getTranslations("AboutPage")
  return createMetadata({
    locale: await getTypedLocale(),
    title: t("metaTitle", { name: siteConfig.name }),
    description: t("metaDescription", { name: siteConfig.name }),
    path: "/gioi-thieu",
  })
}

export default async function AboutPage() {
  const t = await getTranslations("AboutPage")
  const tNav = await getTranslations("Nav")
  const locale = await getTypedLocale()

  const readyLines = Array.from({ length: 4 }, (_, i) => ({
    title: t(`readyLines.${i}.title`),
    text: t(`readyLines.${i}.text`),
  }))
  const equipmentList = Array.from({ length: 6 }, (_, i) => t(`equipmentList.${i}`))
  const capabilityItems = Array.from({ length: 4 }, (_, i) => t(`capabilityItems.${i}.title`))
  const categories = getProductCategories(locale)
  const capabilityHrefs = CAPABILITY_CATEGORY_CODES.map((code) => {
    const category = code ? categories.find((c) => c.code === code) : undefined
    return category ? routes.category(category.slug) : "/lien-he"
  })

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("about"), path: "/gioi-thieu" },
        ]}
        eyebrow={t("eyebrow")}
        title={t("heroTitle")}
        description={t("heroDescription")}
        image={{ src: "/brand/site/workshop-exterior.jpg", alt: t("introImageLabel") }}
      />

      <div className="flex flex-col">
        <section aria-labelledby="intro-title" className="container-page grid gap-14 py-12 md:py-16 lg:grid-cols-[7fr_5fr]">
          <h2 id="intro-title" className="sr-only">
            {t("heroTitle")}
          </h2>
          <div className="flex flex-col gap-4.5 text-base leading-[1.8] text-[#3D4854]">
            <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
            <p>{t("introParagraph1", { taxId: siteConfig.contact.taxId })}</p>
            <p>{t("introParagraph2", { name: siteConfig.name })}</p>
            <p>
              {t("introParagraph3Prefix")}
              <strong className="text-primary">{t("introParagraph3Criteria")}</strong>.
            </p>
          </div>
          <div className="relative pb-7 pl-7">
            <span aria-hidden className="absolute bottom-0 left-0 h-[70%] w-[70%] rounded-2xl border-4 border-gold" />
            <ImagePlaceholder
              label={t("introImageLabel")}
              src="/brand/site/workshop-exterior.jpg"
              className="relative aspect-[4/3.6] w-full rounded-2xl shadow-[0_18px_40px_rgba(0,50,97,.14)]"
            />
          </div>
        </section>

        <section aria-label="Năng lực và thiết bị" className="container-page grid items-stretch gap-10 py-10 md:py-16 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl leading-tight font-extrabold text-primary uppercase md:text-[2.25rem]">
              {t("readyTitle")}
            </h2>
            <p className="mt-1 text-base leading-[1.75] text-[#3D4854]">
              {t("readyParagraph", { name: siteConfig.name })}
            </p>
            {readyLines.map((line, index) => (
              <p key={index} className="text-base leading-[1.75] text-[#3D4854]">
                <strong className="text-foreground">{line.title}</strong>: {line.text}
              </p>
            ))}

            <h2 className="mt-5 text-3xl leading-tight font-extrabold text-primary uppercase md:text-[2.25rem]">
              {t("equipmentTitle")}
            </h2>
            <p className="mt-1 text-base leading-[1.75] text-[#3D4854]">
              {t("equipmentParagraph", { name: siteConfig.name })}
            </p>
            <div className="text-base leading-[1.75] text-[#3D4854]">
              <p className="mb-1">{t("equipmentListIntro")}</p>
              <ul className="flex flex-col gap-1">
                {equipmentList.map((item, index) => (
                  <li key={index} className="flex gap-2">
                    <span aria-hidden>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ImagePlaceholder
            label={t("equipmentImageLabel")}
            src="/brand/site/laser-cnc-workshop.jpg"
            className="min-h-80 w-full rounded-lg lg:min-h-160"
          />
        </section>

        <section aria-label="Tầm nhìn, sứ mệnh, quy trình" className="container-page py-6 md:py-16">
          <div className="rounded-[22px] border bg-white p-6 shadow-[0_18px_50px_rgba(0,50,97,.08)] md:p-9">
            <Tabs defaultValue="vision">
              <TabsList variant="line" aria-label={t("tabsLabel")} className="mb-7 w-full justify-start gap-8 border-b pb-0">
                <TabsTrigger
                  value="vision"
                  className="h-auto flex-none rounded-none border-0 px-0 pb-4 text-base font-extrabold tracking-wide text-muted-foreground uppercase data-active:text-primary"
                >
                  {t("tabVision")}
                </TabsTrigger>
                <TabsTrigger
                  value="mission"
                  className="h-auto flex-none rounded-none border-0 px-0 pb-4 text-base font-extrabold tracking-wide text-muted-foreground uppercase data-active:text-primary"
                >
                  {t("tabMission")}
                </TabsTrigger>
                <TabsTrigger
                  value="process"
                  className="h-auto flex-none rounded-none border-0 px-0 pb-4 text-base font-extrabold tracking-wide text-muted-foreground uppercase data-active:text-primary"
                >
                  {t("tabProcess")}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="vision" className="grid gap-9 lg:grid-cols-[5fr_8fr]">
                <div className="relative h-80 overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,50,97,.16)]">
                  <ImagePlaceholder label={t("tabVision")} src="/brand/site/product-daf-super-shallow.jpg" className="size-full rounded-none" />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-primary to-transparent" />
                  <span className="absolute bottom-4 left-4.5 flex items-center gap-2.5 text-sm font-extrabold tracking-wide text-white uppercase">
                    <span aria-hidden className="h-0.75 w-6.5 rounded-full bg-gold" />
                    {t("tabVision")}
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-4 text-base leading-[1.8] text-[#3D4854]">
                  <p>{t("visionText1")}</p>
                  <p>{t("visionText2", { name: siteConfig.name })}</p>
                </div>
              </TabsContent>

              <TabsContent value="mission" className="grid gap-9 lg:grid-cols-[5fr_8fr]">
                <div className="relative h-80 overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,50,97,.16)]">
                  <ImagePlaceholder label={t("tabMission")} src="/brand/site/project-screwpress-an-anh.jpg" className="size-full rounded-none" />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-primary to-transparent" />
                  <span className="absolute bottom-4 left-4.5 flex items-center gap-2.5 text-sm font-extrabold tracking-wide text-white uppercase">
                    <span aria-hidden className="h-0.75 w-6.5 rounded-full bg-gold" />
                    {t("tabMission")}
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-4 text-base leading-[1.8] text-[#3D4854]">
                  <p>{t("missionText1")}</p>
                  <p>{t("missionText2", { name: siteConfig.name })}</p>
                </div>
              </TabsContent>

              <TabsContent value="process" className="grid gap-9 lg:grid-cols-[5fr_8fr]">
                <div className="relative h-80 overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,50,97,.16)]">
                  <ImagePlaceholder label={t("tabProcess")} src="/brand/site/daf-khung-assembly.jpg" className="size-full rounded-none" />
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-primary to-transparent" />
                  <span className="absolute bottom-4 left-4.5 flex items-center gap-2.5 text-sm font-extrabold tracking-wide text-white uppercase">
                    <span aria-hidden className="h-0.75 w-6.5 rounded-full bg-gold" />
                    {t("tabProcess")}
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-4 text-base leading-[1.8] text-[#3D4854]">
                  <p>{t("processText1")}</p>
                  <p>{t("processText2")}</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section aria-hidden className="relative h-75 overflow-hidden">
          <ImagePlaceholder label="" src="/brand/site/truck-delivery-banner.jpg" className="size-full rounded-none" />
          <span aria-hidden className="absolute inset-0 bg-primary/35" />
        </section>

        <section aria-labelledby="values-title" className="container-page flex flex-col gap-7 py-14 md:py-20">
          <h2 id="values-title" className="text-center text-3xl font-extrabold text-primary uppercase md:text-4xl">
            {t("coreValuesTitle")}
          </h2>
          <ValueCarousel />
        </section>

        <section aria-labelledby="capability-title" className="container-page flex flex-col gap-10 py-10 md:py-20">
          <h2 id="capability-title" className="text-center text-3xl font-extrabold text-primary uppercase md:text-4xl">
            {t("capabilityTitle")}
          </h2>
          <ul className="grid gap-14 sm:gap-8 md:grid-cols-2">
            {capabilityItems.map((title, index) => (
              <li key={index} className="flex flex-col">
                <ImagePlaceholder
                  label={title}
                  src={CAPABILITY_IMAGES[index]}
                  className="aspect-[4/3.2] w-full rounded-md"
                />
                <div className="relative mx-6.5 -mt-15.5 flex flex-col gap-3.5 border-t-[3px] border-primary bg-white px-7 pt-7 pb-6 shadow-[0_16px_36px_rgba(0,50,97,.12)]">
                  <h3 className="text-center text-xl font-extrabold tracking-wide text-foreground uppercase">
                    {title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3D4854]">
                    {t(`capabilityItems.${index}.text`)}
                  </p>
                  <Link
                    href={capabilityHrefs[index]}
                    className="self-center text-[15px] font-extrabold text-primary"
                  >
                    {t("capabilityCtaMore")} ▾
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
