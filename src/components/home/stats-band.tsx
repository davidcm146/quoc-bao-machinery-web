import { revealDelay } from "@/lib/reveal"

/** TODO: replace with `HomePage.stats` from Payload. Figures from "Hồ sơ năng lực Quốc Bảo 2026". */
const stats = [
  { value: "9+", label: "Năm kinh nghiệm" },
  { value: "216", label: "Dự án đã thực hiện" },
  { value: "120+", label: "Khách hàng doanh nghiệp" },
  { value: "[xx] m²", label: "Diện tích nhà xưởng" },
]

export function StatsBand() {
  return (
    <section aria-label="Con số nổi bật" className="bg-brand-dark py-10 text-brand-dark-foreground">
      <dl className="container-page grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            data-reveal="fade"
            style={revealDelay(index)}
            className="flex flex-col-reverse gap-1 border-l-[3px] border-gold pl-3.5 text-left"
          >
            <dt className="text-sm text-brand-dark-foreground/70">{stat.label}</dt>
            <dd className="text-3xl font-bold md:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
