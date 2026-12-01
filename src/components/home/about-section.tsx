import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarIcon,
  DownloadIcon,
  PlayIcon,
  SettingsIcon,
  TruckIcon,
  WrenchIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { siteConfig } from "@/config/site"

const features = [
  { icon: SettingsIcon, title: "Sản xuất máy ép bùn", text: "Khung bản, băng tải, trục vít" },
  { icon: TruckIcon, title: "Lắp đặt, chạy thử", text: "Tận nơi trên toàn quốc" },
  { icon: WrenchIcon, title: "Bảo trì, sửa chữa", text: "Linh kiện, vải lọc sẵn kho" },
  { icon: CalendarIcon, title: "Cho thuê máy", text: "Theo ngày hoặc theo dự án" },
]

/** design-spec "Trang chủ" §5 "Về chúng tôi": stacked photos + rotating badge + tabs. */
export function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-2"
    >
      <div data-reveal className="relative">
        <ImagePlaceholder label="Ảnh văn phòng / đội ngũ" className="aspect-[4/3] w-full" />
        <ImagePlaceholder
          label="Ảnh máy tại công trình"
          className="absolute -right-4 -bottom-6 aspect-[4/3] w-2/3 rounded-xl ring-4 ring-background md:-right-8"
        />
        <button
          type="button"
          aria-label="Xem video giới thiệu công ty"
          className="absolute top-1/4 left-1/4 flex size-14 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg"
        >
          <PlayIcon className="size-5 fill-current" aria-hidden />
        </button>
        <div className="absolute -bottom-5 -left-5 flex size-24 items-center justify-center rounded-full bg-primary">
          {/* Only the dashed ring spins — the text inside stays upright and readable */}
          <span
            aria-hidden
            className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-gold"
          />
          <div className="flex flex-col text-center text-primary-foreground">
            <span className="text-lg font-extrabold">9+</span>
            <span className="px-2 text-[10px] leading-tight">năm kinh nghiệm sản xuất</span>
          </div>
        </div>
      </div>

      <div data-reveal className="flex flex-col gap-5">
        <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
          <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
          Về chúng tôi
        </span>
        <h2 id="about-title" className="text-2xl font-bold md:text-[2rem]">
          Đơn vị sản xuất và cung cấp máy ép bùn
        </h2>
        <p className="text-muted-foreground">
          {siteConfig.name} thành lập năm 2017 tại TP. Hồ Chí Minh, có nhà xưởng riêng và đã thực hiện 216
          hợp đồng cho hơn 120 khách hàng doanh nghiệp trên hơn 25 tỉnh, thành. Chúng tôi thiết kế, sản xuất
          và lắp đặt máy ép bùn trục vít đa đĩa, thiết bị tuyển nổi DAF cùng thiết bị cơ khí môi trường khác.
        </p>

        <ul className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-4.5" aria-hidden />
              </span>
              <div className="flex flex-col">
                <strong className="text-sm font-bold text-brand-dark">{title}</strong>
                <span className="text-xs text-muted-foreground">{text}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button asChild size="lg" className="h-11 px-5">
            <Link href="/gioi-thieu">
              Về chúng tôi
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 px-5">
            <a href="#" data-event="download_catalog" data-event-file="ho-so-nang-luc">
              <DownloadIcon data-icon="inline-start" />
              Tải hồ sơ năng lực
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
