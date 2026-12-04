import { Link } from "@/i18n/navigation"
import {
  BatteryChargingIcon,
  CalendarIcon,
  CheckIcon,
  DownloadIcon,
  EyeIcon,
  FactoryIcon,
  FilterIcon,
  FlagIcon,
  HandshakeIcon,
  KeyRoundIcon,
  PlayIcon,
  ShieldCheckIcon,
  StarIcon,
  TrophyIcon,
  ZapIcon,
} from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Button } from "@/components/ui/button"
import { CustomerLogoCard } from "@/components/shared/customer-logo-card"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { Marquee } from "@/components/shared/marquee"
import { PageHeader } from "@/components/shared/page-header"
import { StackedPhotos } from "@/components/shared/stacked-photos"
import { siteConfig } from "@/config/site"
import { getTypedLocale } from "@/i18n/get-locale"
import { createMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

const STAT_VALUES = ["9+", "219", "120+", "400 m²"]
const ORIENTATION_ICONS = [EyeIcon, FlagIcon, StarIcon]
const MILESTONE_YEARS = ["2017", "2018", "2019", "2020", "2026"]
const STRENGTH_ICONS = [FactoryIcon, TrophyIcon, HandshakeIcon, KeyRoundIcon, ShieldCheckIcon]
const WORLD_VALIDATION_ICONS = [CalendarIcon, FilterIcon, BatteryChargingIcon, ZapIcon]
/** Real workshop photos for `factoryGallery` (messages/*.json), in the same order as its labels.
 * Two of these repeat the Hero/rental-promo images at thumbnail size — there weren't enough
 * distinct real photos in the company profile to give every slot sitewide a unique one. */
const FACTORY_GALLERY_IMAGES = [
  "/brand/site/lathe-machining.jpg",
  "/brand/site/press-brake-komatsu.jpg",
  "/brand/site/delivery-truck-crane.jpg",
  "/brand/site/finished-screw-press.jpg",
  "/brand/site/shipping-delivery.jpg",
]

/** Not translated: proper names/roles stay the same across locales. */
const leaders = [
  { name: "Dương Thanh Hải", role: "Giám đốc, Kỹ sư Cơ khí" },
  { name: "Mai Thị Hoàng My", role: "Kỹ sư Môi trường – Phòng Kỹ thuật" },
  { name: "Đặng Trần Duy", role: "Quản đốc xưởng, Kỹ sư Cơ khí" },
]
/** `logo` is a real logo file under /public/brand/customers; others still fall back to a text placeholder. */
const customerLogos: { name: string; logo?: string }[] = [
  // Nhà máy sản xuất
  { name: "Mỹ phẩm LG Vina", logo: "/brand/customers/lg-vina.jpg" },
  { name: "Sữa Đà Lạt" },
  { name: "Cadovimex II" },
  { name: "XNK Thủy sản Cửu Long" },
  { name: "XNK Sa Giang" },
  { name: "Tasifish" },
  { name: "Vinafish" },
  { name: "Baseafood" },
  { name: "B'LAOFOOD" },
  { name: "Meatdeli Sài Gòn" },
  { name: "Thực phẩm Cánh Đồng Việt" },
  { name: "Dược phẩm Tam Long" },
  { name: "CPV Food Bình Phước" },
  { name: "Phụ liệu may VinaZip" },
  // Cấp nước, hạ tầng
  { name: "CP Cấp nước Thừa Thiên Huế", logo: "/brand/customers/cap-nuoc-thua-thien-hue.png" },
  { name: "CP Nước sạch Thanh Hà" },
  { name: "CP Đầu tư Tân Đức (KCN Tân Đức)" },
  { name: "DV Môi trường Đô thị Hòa Bình" },
  // Nhà thầu môi trường
  { name: "Môi trường & Phát triển Hoàng Long" },
  { name: "Văn Lang", logo: "/brand/customers/van-lang.jpg" },
  { name: "Xây dựng – Môi trường An Anh", logo: "/brand/customers/an-anh.jpg" },
  { name: "SaCoTec" },
  { name: "Nam Việt Á" },
  { name: "M&A" },
  { name: "Mê Kông Xanh" },
  { name: "Panaco" },
  { name: "Nakagawa Việt Nam" },
  { name: "Polygreen" },
  { name: "Envico" },
  { name: "Senco" },
  // Chăn nuôi
  { name: "Chăn nuôi Thuận Duyên Một" },
  { name: "Chăn nuôi Lâm Phát" },
  { name: "Chăn nuôi Trường Sơn" },
]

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

  const stats = STAT_VALUES.map((value, i) => ({ value, label: t(`stats.${i}`) }))
  const storyPoints = Array.from({ length: 4 }, (_, i) => t(`storyPoints.${i}`))
  const orientation = ORIENTATION_ICONS.map((icon, i) => ({
    icon,
    title: t(`orientation.${i}.title`),
    text: t(`orientation.${i}.text`),
  }))
  const strengths = STRENGTH_ICONS.map((icon, i) => ({
    icon,
    title: t(`strengths.${i}.title`),
    text: t(`strengths.${i}.text`),
  }))
  const worldValidationFacts = WORLD_VALIDATION_ICONS.map((icon, i) => ({
    icon,
    title: t(`worldValidationFacts.${i}.title`),
    text: t(`worldValidationFacts.${i}.text`),
  }))
  const milestones = MILESTONE_YEARS.map((year, i) => ({
    year,
    title: i === 0 ? t(`milestones.${i}.title`, { name: siteConfig.name }) : t(`milestones.${i}.title`),
    text: t(`milestones.${i}.text`),
  }))
  const factoryPoints = Array.from({ length: 4 }, (_, i) => t(`factoryPoints.${i}`))
  const factoryGallery = Array.from({ length: 5 }, (_, i) => t(`factoryGallery.${i}`))

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: tNav("home"), path: "/" },
          { name: tNav("about"), path: "/gioi-thieu" },
        ]}
        eyebrow={t("eyebrow")}
        title={t("heroTitle", { name: siteConfig.name })}
        description={t("heroDescription", { name: siteConfig.name })}
        actions={
          <>
            <Button asChild size="lg" className="h-12 bg-gold px-5 text-gold-foreground hover:bg-gold/85">
              <a
                href="/ho-so-nang-luc-quoc-bao.pdf"
                download
                data-event="download_catalog"
                data-event-file="ho-so-nang-luc"
              >
                <DownloadIcon data-icon="inline-start" />
                <span className="sm:hidden">{t("ctaDownloadShort")}</span>
                <span className="hidden sm:inline">{t("ctaDownloadFull")}</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-white/85 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#">
                <PlayIcon data-icon="inline-start" />
                <span className="sm:hidden">{t("ctaVideoShort")}</span>
                <span className="hidden sm:inline">{t("ctaVideoFull")}</span>
              </a>
            </Button>
          </>
        }
      />

      <div className="container-page flex flex-col gap-20 py-16">
        <dl className="grid grid-cols-2 gap-6 divide-border rounded-2xl border bg-card p-6 shadow-[0_18px_44px_rgba(15,61,35,.14)] md:p-8 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col-reverse gap-1 lg:pl-6 lg:first:pl-0">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="story-title" className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <StackedPhotos
              photos={[
                { label: t("officePhotoLabel"), src: "/brand/site/factory-exterior.jpg" },
                { label: t("sitePhotoLabel"), src: "/brand/site/daf-scraper-assembly.jpg" },
              ]}
            />
            <span className="absolute -top-4 -right-4 flex flex-col items-center justify-center rounded-xl bg-gold px-4 py-2.5 text-center text-gold-foreground shadow-md">
              <span className="text-base font-extrabold">2017</span>
              <span className="text-[10px] leading-tight">{t("foundedYearLabel")}</span>
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("storyEyebrow")}
            </span>
            <h2 id="story-title" className="text-2xl font-bold md:text-[2rem]">
              {t("storyTitle")}
            </h2>
            <p className="text-muted-foreground">{t("storyParagraph1", { name: siteConfig.name })}</p>
            <p className="text-muted-foreground">{t("storyParagraph2")}</p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {storyPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-2 text-sm font-semibold">
                  <CheckIcon className="size-4 shrink-0 text-primary" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="orientation-title"
          className="-mx-4 flex flex-col gap-8 bg-[#F4FAF6] px-4 py-14 sm:-mx-6 sm:px-6 lg:rounded-3xl lg:px-14"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("orientationEyebrow")}
            </span>
            <h2 id="orientation-title" className="text-2xl font-bold md:text-[2rem]">
              {t("orientationTitle")}
            </h2>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {orientation.map(({ icon: Icon, title, text }, index) => (
              <li key={index} className="flex flex-col gap-3 rounded-xl border p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="strengths-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("strengthsEyebrow")}
            </span>
            <h2 id="strengths-title" className="text-2xl font-bold md:text-[2rem]">
              {t("strengthsTitle")}
            </h2>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }, index) => (
              <li key={index} className="flex flex-col gap-3 rounded-xl border p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="world-validation-title"
          className="-mx-4 flex flex-col gap-6 bg-[#F4FAF6] px-4 py-14 sm:-mx-6 sm:px-6 lg:rounded-3xl lg:px-14"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("worldValidationEyebrow")}
            </span>
            <h2 id="world-validation-title" className="text-2xl font-bold md:text-[2rem]">
              {t("worldValidationTitle")}
            </h2>
            <p className="max-w-3xl text-muted-foreground">{t("worldValidationIntro")}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {worldValidationFacts.map(({ icon: Icon, title, text }, index) => (
              <li key={index} className="flex flex-col gap-3 rounded-xl border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground italic">{t("worldValidationSource")}</p>
        </section>

        <section aria-labelledby="milestones-title" className="flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("milestonesEyebrow")}
            </span>
            <h2 id="milestones-title" className="text-2xl font-bold md:text-[2rem]">
              {t("milestonesTitle")}
            </h2>
          </div>
          <ol className="relative flex flex-col gap-10 pl-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pl-0 lg:grid-cols-5">
            <span aria-hidden className="absolute top-0 bottom-0 left-6 w-0.5 bg-primary sm:hidden" />
            {milestones.map((milestone, index) => (
              <li
                key={index}
                className="relative flex items-start gap-3 sm:flex-col sm:items-center sm:gap-2 sm:text-center"
              >
                {index < milestones.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-6 left-1/2 hidden h-0.5 w-full bg-primary lg:block"
                  />
                )}
                <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-4 ring-accent">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1 pt-1 sm:pt-0">
                  <strong className="text-[22px] text-primary">{milestone.year}</strong>
                  <h3 className="font-bold">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground">{milestone.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="factory-title"
          className="-mx-4 grid gap-8 bg-brand-dark px-4 py-14 text-brand-dark-foreground sm:-mx-6 sm:px-6 lg:grid-cols-2 lg:items-center lg:rounded-3xl lg:px-14"
        >
          <div className="order-last flex flex-col gap-4 lg:order-none">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
              {t("factoryEyebrow")}
            </span>
            <h2 id="factory-title" className="text-2xl font-bold text-brand-dark-foreground md:text-[2rem]">
              {t("factoryTitle")}
            </h2>
            <p className="text-brand-dark-foreground/80">{t("factoryParagraph", { name: siteConfig.name })}</p>
            <ul className="flex flex-col gap-2">
              {factoryPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-2.5 text-sm font-semibold">
                  <span aria-hidden className="size-2 shrink-0 rounded-full bg-gold" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first grid grid-cols-2 gap-3 lg:order-none">
            <ImagePlaceholder
              tone="dark"
              label={t("factoryOverviewLabel")}
              src="/brand/site/workshop-fabrication.jpg"
              className="col-span-2 aspect-video"
            />
            {factoryGallery.map((label, index) => (
              <ImagePlaceholder
                key={index}
                tone="dark"
                label={label}
                src={FACTORY_GALLERY_IMAGES[index]}
                className={cn("aspect-[4/3]", index >= 2 && "hidden lg:block")}
              />
            ))}
          </div>
        </section>

        <section
          aria-label={t("quoteAriaLabel")}
          className="grid gap-8 rounded-2xl bg-surface p-8 md:grid-cols-[280px_1fr] md:p-12"
        >
          <ImagePlaceholder label={t("directorPhotoLabel")} className="hidden aspect-[4/5] w-full md:block" />
          <figure className="flex flex-col justify-center gap-4">
            <span aria-hidden className="font-serif text-6xl leading-none text-gold">
              “
            </span>
            <div className="flex items-start gap-3 md:block">
              <ImagePlaceholder
                label={t("directorPhotoLabel")}
                className="size-14 shrink-0 rounded-full [&>span]:hidden md:hidden"
              />
              <blockquote className="-mt-4 text-xl leading-relaxed font-semibold text-brand-dark md:mt-0 md:text-2xl">
                {t("quoteText", { name: siteConfig.name })}
              </blockquote>
            </div>
            <figcaption className="text-sm text-muted-foreground">
              <strong className="block text-brand-dark">Dương Thanh Hải</strong>
              {t("quoteAuthorRole", { name: siteConfig.name })}
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="leaders-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("leadersEyebrow")}
            </span>
            <h2 id="leaders-title" className="text-2xl font-bold md:text-[2rem]">
              {t("leadersTitle")}
            </h2>
          </div>
          <ul className="-mx-4 no-scrollbar flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {leaders.map((leader) => (
              <li
                key={leader.role}
                className="flex w-36 shrink-0 flex-col items-center gap-3 text-center sm:w-auto"
              >
                <ImagePlaceholder label={t("portraitLabel")} className="aspect-square w-full rounded-xl" />
                <strong>{leader.name}</strong>
                <span className="text-sm font-semibold text-primary">{leader.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="partners-title"
          className="-mx-4 flex flex-col gap-8 bg-[#F4FAF6] px-4 py-14 sm:-mx-6 sm:px-6 lg:rounded-3xl lg:px-14"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              {t("partnersEyebrow")}
            </span>
            <h2 id="partners-title" className="text-2xl font-bold md:text-[2rem]">
              {t("partnersTitle")}
            </h2>
          </div>
          <Marquee className="overflow-hidden" trackClassName="gap-5" fadeEdgeColor="#F4FAF6">
            {[...customerLogos, ...customerLogos].map((customer, index) => (
              <CustomerLogoCard key={`${customer.name}-${index}`} name={customer.name} logo={customer.logo} />
            ))}
          </Marquee>
        </section>

        <section className="flex flex-col items-center gap-6 rounded-2xl bg-primary p-8 text-center text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12 md:text-left">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-primary-foreground md:text-2xl">{t("closingCtaTitle")}</h2>
            <p className="max-w-xl text-primary-foreground/85">{t("closingCtaDescription")}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <Button
              asChild
              size="lg"
              className="h-12 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85"
            >
              <Link href="/lien-he">{t("closingCtaContact")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hidden h-12 border-white/85 bg-transparent px-6 text-base text-primary-foreground hover:bg-white/10 hover:text-primary-foreground sm:inline-flex"
            >
              <a
                href="/ho-so-nang-luc-quoc-bao.pdf"
                download
                data-event="download_catalog"
                data-event-file="ho-so-nang-luc"
              >
                <DownloadIcon data-icon="inline-start" />
                {t("ctaDownloadShort")}
              </a>
            </Button>
          </div>
        </section>
      </div>
    </>
  )
}
