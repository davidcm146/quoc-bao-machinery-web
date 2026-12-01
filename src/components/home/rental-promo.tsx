import Link from "next/link"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"

const benefits = [
  "Khung bản, băng tải, trục vít",
  "Thời gian thuê linh hoạt",
  "Hỗ trợ kỹ thuật trong thời gian thuê",
]

/** Dark band promoting the rental service (design-spec "Trang chủ" §5). */
export function RentalPromo() {
  return (
    <section aria-labelledby="rental-title" className="bg-surface py-14 md:py-20">
      <div
        data-reveal
        className="container-page grid overflow-hidden rounded-2xl bg-brand-dark text-brand-dark-foreground lg:grid-cols-2"
      >
        <div className="flex flex-col gap-4 p-7 md:p-10">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
            Dịch vụ
          </span>
          <h2 id="rental-title" className="text-2xl text-white font-bold md:text-[2rem]">
            Cho thuê máy ép bùn
          </h2>
          <p className="max-w-md text-brand-dark-foreground/80">
            Thuê máy ép bùn và thiết bị đi kèm cho giai đoạn nạo vét, sự cố hệ thống hoặc công trình ngắn hạn.
          </p>
          <ul className="flex flex-col gap-2.5">
            {benefits.map((text) => (
              <li key={text} className="flex items-center gap-3 text-sm">
                <CheckIcon className="size-4 shrink-0 text-gold" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg" className="h-11 bg-gold px-5 text-gold-foreground hover:bg-gold/85">
              <Link href={routes.rental()}>Xem máy cho thuê</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-white/40 bg-transparent px-5 text-brand-dark-foreground hover:bg-white/10 hover:text-brand-dark-foreground"
            >
              <Link href={`${routes.rental()}#yeu-cau-thue`}>Gửi yêu cầu thuê</Link>
            </Button>
          </div>
        </div>
        <ImagePlaceholder
          tone="dark"
          label="Ảnh máy cho thuê tại công trình"
          className="h-full min-h-56 w-full rounded-none"
        />
      </div>
    </section>
  )
}
