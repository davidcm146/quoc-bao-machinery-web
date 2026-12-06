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
    <section aria-labelledby="partners-title" className="border-t bg-white py-14 md:py-20">
      <div className="container-page flex flex-col gap-8">
        <div data-reveal suppressHydrationWarning className="flex flex-col items-center gap-2 text-center">
          <h2
            id="partners-title"
            className="text-2xl font-extrabold tracking-tight text-primary uppercase md:text-[2rem]"
          >
            {t("title")}
          </h2>
          <span aria-hidden className="h-1 w-16 rounded-full bg-gold" />
          <p className="mt-1 text-base text-muted-foreground">{t("description")}</p>
        </div>

        <Marquee className="overflow-hidden" trackClassName="gap-6">
          {[...PARTNERS, ...PARTNERS].map((partner, index) => (
            <CustomerLogoCard key={`${partner.name}-${index}`} name={partner.name} logo={partner.logo} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
