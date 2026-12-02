import {
  DownloadIcon,
  HeadsetIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { ContactForm } from "@/components/contact/contact-form"
import { OfficeCard } from "@/components/contact/office-card"
import { JsonLd } from "@/components/seo/json-ld"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import type { FaqItem } from "@/types/common"
import { createMetadata, faqJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

const channels = [
  {
    icon: PhoneIcon,
    label: "Hotline 24/7",
    value: siteConfig.contact.hotline,
    href: siteConfig.contact.hotlineHref,
    iconClass: "bg-gold text-gold-foreground",
    valueClass: "text-lg text-primary",
  },
  {
    icon: HeadsetIcon,
    label: "Chat Zalo",
    value: siteConfig.contact.zalo,
    href: siteConfig.contact.zaloHref,
    iconClass: "bg-zalo text-zalo-foreground",
    valueClass: "text-sm font-bold text-brand-dark",
    iconIsZaloBadge: true,
  },
  {
    icon: MailIcon,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    iconClass: "bg-accent text-primary",
    valueClass: "text-sm font-bold text-brand-dark",
  },
  {
    icon: DownloadIcon,
    label: "Tải về",
    value: "Hồ sơ năng lực",
    href: "#",
    iconClass: "bg-accent text-primary",
    valueClass: "text-sm font-bold text-brand-dark",
  },
]

const departments = [
  { icon: UsersIcon, name: "Phòng kinh doanh", desc: "Dương Thanh Hải · Tư vấn chọn máy, báo giá" },
  { icon: HeadsetIcon, name: "Cho thuê máy", desc: "Dương Thanh Hải · Máy sẵn sàng, điều kiện thuê" },
  { icon: ShieldCheckIcon, name: "Kỹ thuật, bảo hành", desc: "Đặng Trần Duy · Lắp đặt, bảo trì, sửa chữa" },
]

const faqs: FaqItem[] = [
  { question: "Bao lâu thì nhận được báo giá?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
  {
    question: "Có khảo sát tận nơi không?",
    answer:
      "Có. Kỹ sư Quốc Bảo khảo sát hiện trạng, tư vấn công nghệ và đề xuất cấu hình phù hợp với lưu lượng, đặc tính nước thải và ngân sách trước khi báo giá.",
  },
  {
    question: "Thuê máy cần chuẩn bị gì?",
    answer:
      "Chỉ cần chuẩn bị mặt bằng lắp đặt và nguồn điện; Quốc Bảo vận chuyển, lắp đặt và hướng dẫn vận hành tại chỗ. Có thể thuê chạy thử trên chính bùn của nhà máy trước khi quyết định mua.",
  },
  {
    question: "Bảo hành và hỗ trợ kỹ thuật thế nào?",
    answer:
      "Bảo hành 18 tháng kể từ ngày bàn giao, bảo trì trọn đời. Kỹ thuật có mặt tại công trình chậm nhất 48 giờ sau khi nhận yêu cầu, hỗ trợ qua hotline 24/7.",
  },
]

export const metadata = createMetadata({
  title: `Liên hệ ${siteConfig.name}`,
  description: `Thông tin liên hệ ${siteConfig.name}: hotline, email, địa chỉ văn phòng, nhà xưởng và biểu mẫu gửi yêu cầu.`,
  path: "/lien-he",
})

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Liên hệ", path: "/lien-he" },
        ]}
        eyebrow="Liên hệ"
        title={`Liên hệ với ${siteConfig.name}`}
        description="Tư vấn chọn máy, báo giá, thuê máy hoặc hỗ trợ kỹ thuật. Gọi hotline để được phản hồi nhanh nhất."
      />

      <section aria-label="Bản đồ và văn phòng" className="relative flex flex-col gap-8">
        <div className="relative flex h-[380px] items-center overflow-hidden md:h-135">
          <ImagePlaceholder label="Bản đồ chỉ đường" className="absolute inset-0 size-full rounded-none" />
          <span
            aria-hidden
            className="absolute top-1/3 left-1/2 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/50 motion-reduce:hidden" />
            <MapPinIcon className="relative size-4" aria-hidden />
          </span>
          <div className="relative container-page">
            <OfficeCard />
          </div>
        </div>

        <div className="container-page">
          <ul className="relative z-10 -mt-20 grid grid-cols-2 gap-3 rounded-2xl border bg-card p-4 shadow-[0_18px_44px_rgba(15,61,35,.14)] md:p-5 lg:grid-cols-4">
            {channels.map(({ icon: Icon, label, value, href, iconClass, valueClass, iconIsZaloBadge }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg p-2"
                >
                  <span
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-full",
                      iconClass
                    )}
                  >
                    {iconIsZaloBadge ? (
                      <span className="text-xs font-extrabold">Zalo</span>
                    ) : (
                      <Icon className="size-5" aria-hidden />
                    )}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className={cn("font-bold", valueClass)}>{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page flex flex-col gap-16 py-16">
        <section aria-labelledby="form-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Gửi yêu cầu
            </span>
            <h2 id="form-title" className="text-2xl font-bold md:text-[2rem]">
              Để lại thông tin, kỹ sư sẽ gọi lại
            </h2>
            <p className="text-sm text-muted-foreground">
              Phản hồi trong giờ làm việc. Cần gấp, gọi <strong>{siteConfig.contact.hotline}</strong>.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-5 rounded-2xl border border-[#D3E6D9] p-6 md:p-8">
              <ContactForm />
            </div>

            <div className="flex flex-col gap-5 self-start rounded-2xl bg-brand-dark p-6 text-brand-dark-foreground md:p-8">
              <h2 className="text-xl font-bold text-brand-dark-foreground">Gọi thẳng bộ phận phụ trách</h2>
              <p className="text-sm text-brand-dark-foreground/70">
                Không cần chờ chuyển máy, gặp đúng người xử lý.
              </p>
              <ul className="flex flex-col gap-4">
                {departments.map(({ icon: Icon, name, desc }) => (
                  <li key={name} className="flex items-center gap-3 rounded-xl bg-white/5 p-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="flex-1">
                      <strong className="block text-sm">{name}</strong>
                      <span className="hidden text-xs text-brand-dark-foreground/70 sm:block">{desc}</span>
                    </div>
                    <a
                      href={siteConfig.contact.hotlineHref}
                      aria-label={`Gọi ${name}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground"
                    >
                      <PhoneIcon className="size-4" aria-hidden />
                    </a>
                    <a
                      href={siteConfig.contact.zaloHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat Zalo ${name}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zalo text-xs font-bold text-zalo-foreground"
                    >
                      <HeadsetIcon className="size-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className="grid gap-8 rounded-2xl bg-[#F4FAF6] p-6 md:p-8 lg:grid-cols-[1fr_1.4fr]"
        >
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Hỏi đáp
            </span>
            <h2 id="faq-title" className="text-2xl font-bold md:text-[2rem]">
              Câu hỏi thường gặp trước khi liên hệ
            </h2>
            <p className="text-muted-foreground">
              Chưa thấy câu trả lời? Gọi{" "}
              <strong className="text-brand-dark">{siteConfig.contact.hotline}</strong>.
            </p>
          </div>
          <div className="flex flex-col divide-y">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-brand-dark marker:content-none">
                  {faq.question}
                  <span aria-hidden className="shrink-0 text-lg text-primary group-open:hidden">
                    +
                  </span>
                  <span aria-hidden className="hidden shrink-0 text-lg text-primary group-open:inline">
                    ⌄
                  </span>
                </summary>
                <p className="pt-2 text-sm text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <JsonLd data={faqJsonLd(faqs)} />
    </>
  )
}
