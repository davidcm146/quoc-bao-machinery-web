import Link from "next/link"
import { PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/seo/json-ld"
import { FaqList } from "@/components/shared/faq-list"
import { PageHeader, PageHeaderChip } from "@/components/shared/page-header"
import { RentalCard } from "@/components/shared/rental-card"
import { SpecTable } from "@/components/shared/spec-table"
import { RentalForm } from "@/components/rental/rental-form"
import { siteConfig } from "@/config/site"
import { rentalMachines } from "@/features/products/rental-mock-data"
import type { FaqItem } from "@/types/common"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

const steps = [
  { title: "Gửi yêu cầu", text: "Cho biết máy cần thuê, thời gian và địa điểm." },
  { title: "Tư vấn, báo giá", text: "Kỹ sư xác nhận máy phù hợp và báo giá thuê." },
  { title: "Ký hợp đồng", text: "Thống nhất thời gian thuê, đặt cọc, lịch giao." },
  { title: "Giao máy, vận hành", text: "Giao, lắp đặt, chạy thử và hỗ trợ trong thời gian thuê." },
]

const conditions = [
  { label: "Thời gian thuê tối thiểu", value: "[__] ngày" },
  { label: "Đặt cọc", value: "[Mức cọc, hình thức thanh toán]" },
  { label: "Giá thuê", value: "Báo theo loại máy, thời gian thuê và vị trí công trình" },
  {
    label: "Phạm vi giao nhận",
    value:
      "TP.HCM và bán kính dưới 300 km: hỗ trợ chi phí vận chuyển, nâng hạ (cần mặt bằng đáp ứng xe cẩu 10 tấn). Ngoài 300 km: hỗ trợ xe tải vận chuyển, không gồm nâng hạ.",
  },
  {
    label: "Lắp đặt, chạy thử",
    value:
      "Hướng dẫn lắp đặt đường ống công nghệ và quy trình vận hành ngay khi thiết bị đến công trình, chuyển giao công nghệ cho cán bộ vận hành của khách hàng.",
  },
  {
    label: "Hỗ trợ vận hành",
    value: "Kỹ thuật có mặt trong 48 giờ khi cần hỗ trợ; có thể liên hệ trực tiếp kỹ thuật bất cứ khi nào.",
  },
]

const faqs: FaqItem[] = [
  { question: "Thuê tối thiểu bao lâu?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
  { question: "Có cần đặt cọc không?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
  { question: "Giá thuê được tính thế nào?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
  {
    question: "Ai chịu trách nhiệm khi máy gặp sự cố?",
    answer:
      "Quốc Bảo chịu trách nhiệm bảo trì trong suốt thời gian thuê; kỹ thuật có mặt tại công trình chậm nhất 48 giờ khi có sự cố, hỗ trợ qua hotline 24/7.",
  },
]

const filterGroups = [
  {
    legend: "Loại máy",
    options: ["Máy ép bùn khung bản", "Máy ép bùn băng tải", "Máy ép bùn trục vít", "Thiết bị đi kèm"],
  },
  { legend: "Tình trạng", options: ["Sẵn sàng cho thuê", "Đang cho thuê"] },
]

const path = routes.rental()
const description =
  "Cho thuê máy ép bùn khung bản, băng tải, trục vít cho công trình, nhà máy cần xử lý bùn ngắn hạn hoặc theo dự án. Giao máy, lắp đặt và hỗ trợ kỹ thuật tận nơi."

export const metadata = createMetadata({
  title: `Cho thuê máy ép bùn - Khung bản, băng tải, trục vít | ${siteConfig.name}`,
  description,
  path,
})

export default function RentalPage() {
  const availableCount = rentalMachines.filter((m) => m.status === "available").length

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Cho thuê máy", path },
        ]}
        eyebrow="Dịch vụ"
        title="Cho thuê máy ép bùn"
        description="Thuê máy ép bùn khung bản, băng tải, trục vít cho công trình, nhà máy cần xử lý bùn ngắn hạn hoặc theo dự án."
        chips={
          <>
            <PageHeaderChip>✓ Thuê tối thiểu [__] ngày</PageHeaderChip>
            <PageHeaderChip>✓ Giao máy, lắp đặt tận nơi</PageHeaderChip>
            <PageHeaderChip>✓ Hỗ trợ kỹ thuật khi thuê</PageHeaderChip>
          </>
        }
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="h-12 w-full bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85 sm:w-auto"
            >
              <Link href="#yeu-cau-thue">Gửi yêu cầu thuê</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hidden h-12 border-white/85 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              <a href={siteConfig.contact.hotlineHref}>
                <PhoneIcon data-icon="inline-start" />
                {siteConfig.contact.hotline}
              </a>
            </Button>
          </>
        }
      />

      <div className="container-page flex flex-col gap-12 py-16">
        <section aria-labelledby="quy-trinh" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Quy trình
            </span>
            <h2 id="quy-trinh" className="text-2xl font-bold md:text-[2rem]">
              Quy trình thuê máy
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3.5 rounded-xl border p-4.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="text-base">{step.title}</strong>
                  <span className="text-sm text-muted-foreground">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
          <aside className="hidden flex-col gap-5 lg:flex">
            <section className="overflow-hidden rounded-lg border">
              <h2 className="bg-brand-dark px-4.5 py-3 text-sm font-bold text-brand-dark-foreground">
                Lọc máy cho thuê
              </h2>
              <div className="flex flex-col gap-4.5 p-4.5">
                {filterGroups.map((group) => (
                  <fieldset key={group.legend} className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">{group.legend}</legend>
                    {group.options.map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4.5 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                ))}
                <Button type="button" className="h-11">
                  Lọc máy
                </Button>
              </div>
            </section>

            <div className="flex flex-col gap-1.5 rounded-lg bg-primary p-5 text-primary-foreground">
              <strong>Cần máy gấp?</strong>
              <a href={siteConfig.contact.hotlineHref} className="text-sm text-primary-foreground/85">
                Gọi ngay: {siteConfig.contact.hotline}
              </a>
            </div>
          </aside>

          <section aria-labelledby="danh-sach" className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 border-b-2 border-primary pb-2.5">
              <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
                <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
                Máy sẵn sàng
              </span>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 id="danh-sach" className="text-2xl font-bold md:text-[2rem]">
                  Máy cho thuê
                </h2>
                <span className="text-sm text-muted-foreground">
                  <strong className="text-brand-dark">{availableCount}</strong> máy sẵn sàng
                </span>
              </div>
            </div>

            <div className="-mx-4 no-scrollbar flex gap-2 overflow-x-auto px-4 lg:hidden">
              {["Tất cả", ...filterGroups.flatMap((g) => g.options)].map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                    index === 0
                      ? "border-primary bg-primary text-primary-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <ul className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {rentalMachines.map((machine) => (
                <li key={`${machine.categorySlug}-${machine.slug}`}>
                  <RentalCard machine={machine} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="dieu-kien" className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Điều kiện
            </span>
            <h2 id="dieu-kien" className="text-2xl font-bold md:text-[2rem]">
              Điều kiện thuê
            </h2>
          </div>
          <SpecTable rows={conditions} stackOnMobile />
        </section>

        <section id="yeu-cau-thue" className="flex scroll-mt-20 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Yêu cầu thuê
            </span>
            <h2 id="rental-form-title" className="text-2xl font-bold md:text-[2rem]">
              Gửi yêu cầu thuê máy
            </h2>
            <p className="text-sm text-muted-foreground">
              Kỹ sư sẽ gọi lại xác nhận máy, lịch giao và báo giá thuê.
            </p>
          </div>
          <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-2xl border-2 border-primary p-6 md:p-7">
              <RentalForm />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
                <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
                Câu hỏi thường gặp
              </h2>
              <FaqList items={faqs} />
            </div>
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          serviceJsonLd({
            name: "Cho thuê máy ép bùn",
            description,
            path,
          }),
          faqJsonLd(faqs),
        ]}
      />
    </>
  )
}
