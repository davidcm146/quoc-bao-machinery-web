import { useTranslations } from "next-intl"

import { CustomerLogoCard } from "@/components/shared/customer-logo-card"
import { Marquee } from "@/components/shared/marquee"

/*
 * Only the customers with a real logo file go in this short homepage strip — mixing
 * real logos with blank placeholder cards looked inconsistent ("to cái nhỏ"). The full
 * named list (including customers with no logo yet) is on the About page instead.
 */
const PARTNERS: { name: string; logo: string }[] = [
  { name: "Mỹ phẩm LG Vina", logo: "/brand/customers/lg-vina.jpg" },
  { name: "CP Cấp nước Thừa Thiên Huế", logo: "/brand/customers/cap-nuoc-thua-thien-hue.png" },
  { name: "Văn Lang", logo: "/brand/customers/van-lang.jpg" },
  { name: "Xây dựng – Môi trường An Anh", logo: "/brand/customers/an-anh.jpg" },
]

/** Logo marquee (design-spec ".mq", paused on hover). */
export function PartnersMarquee() {
  const t = useTranslations("PartnersMarquee")

  return (
    <section aria-labelledby="partners-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-8">
        <div data-reveal className="flex flex-col gap-2">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            {t("eyebrow")}
          </span>
          <h2 id="partners-title" className="text-2xl font-bold md:text-[2rem]">
            {t("title")}
          </h2>
        </div>

        <Marquee className="overflow-hidden" trackClassName="gap-5">
          {[...PARTNERS, ...PARTNERS].map((partner, index) => (
            <CustomerLogoCard key={`${partner.name}-${index}`} name={partner.name} logo={partner.logo} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
