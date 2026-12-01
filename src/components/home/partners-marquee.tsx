import { ImagePlaceholder } from "@/components/shared/image-placeholder"

/** TODO: replace with `HomePage.partners` / `.certificates` logo uploads. */
const partners = Array.from({ length: 6 }, (_, i) => `Logo khách hàng ${i + 1}`)
const certificates = ["Chứng nhận 1", "Chứng nhận 2", "Chứng nhận 3", "Giải thưởng"]

/** Logo marquee (design-spec ".mq", paused on hover) + certificate strip. */
export function PartnersMarquee() {
  return (
    <section aria-labelledby="partners-title" className="bg-surface py-14 md:py-20">
      <div className="container-page flex flex-col gap-8">
        <div data-reveal className="flex flex-col gap-2">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            Đối tác
          </span>
          <h2 id="partners-title" className="text-2xl font-bold md:text-[2rem]">
            Khách hàng &amp; đối tác tin dùng
          </h2>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-10">
            {[...partners, ...partners].map((label, index) => (
              <ImagePlaceholder
                key={`${label}-${index}`}
                label={label}
                className="h-14 w-36 shrink-0 text-[11px] [&>span]:hidden"
              />
            ))}
          </div>
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {certificates.map((cert) => (
            <li
              key={cert}
              className="rounded-full border border-primary/30 bg-accent px-3.5 py-1.5 text-sm font-semibold text-primary"
            >
              [{cert}]
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
