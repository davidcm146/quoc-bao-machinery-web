import Link from "next/link"
import { CheckIcon, DownloadIcon, EyeIcon, FlagIcon, PlayIcon, StarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { createMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

const stats = [
  { value: "9+", label: "Năm kinh nghiệm" },
  { value: "216", label: "Dự án đã thực hiện" },
  { value: "120+", label: "Khách hàng doanh nghiệp" },
  { value: "[xx] m²", label: "Diện tích nhà xưởng" },
]

const storyPoints = [
  "Thiết kế theo yêu cầu",
  "Sản xuất tại Việt Nam",
  "Lắp đặt toàn quốc",
  "Bán và cho thuê máy",
]

const orientation = [
  {
    icon: EyeIcon,
    title: "Tầm nhìn",
    text: "Trở thành nhà sản xuất thiết bị cơ khí môi trường hàng đầu Việt Nam, đưa thiết bị xử lý nước thải “Made in Vietnam” đạt chất lượng tương đương hàng nhập khẩu.",
  },
  {
    icon: FlagIcon,
    title: "Sứ mệnh",
    text: "Cung cấp thiết bị bền bỉ, vận hành đơn giản, chi phí hợp lý, giúp doanh nghiệp xử lý nước thải đạt quy chuẩn và góp phần xây dựng môi trường sống xanh – sạch – đẹp.",
  },
  {
    icon: StarIcon,
    title: "Giá trị cốt lõi",
    text: "Chất lượng, trung thực, tận tâm và đổi mới trong từng dự án.",
  },
]

const milestones = [
  {
    year: "2017",
    title: `Thành lập ${siteConfig.name}`,
    text: "Thành lập ngày 14/02/2017 tại TP.HCM. Hợp đồng đầu tiên: máy ép bùn trục vít đa đĩa, tuyển nổi DAF cho LG Vina.",
  },
  {
    year: "2018",
    title: "Mở rộng thị trường",
    text: "Cung cấp thiết bị DAF công suất 100 m³/h; mở rộng khách hàng ra Hà Nội, Huế, Hưng Yên, Phú Yên.",
  },
  {
    year: "2019",
    title: "Ra mắt dịch vụ cho thuê máy ép bùn",
    text: "Cung cấp lược rác tĩnh 120–150 m³/h cho trạm XLNT tập trung KCN Tân Đức (Long An).",
  },
  {
    year: "2020",
    title: "Năm cao điểm, 36 hợp đồng",
    text: "Lược rác trống quay 400 m³/h; máy ép bùn băng tải khổ 2000 mm.",
  },
  {
    year: "2026",
    title: "Ra mắt nhận diện QUOC BAO",
    text: "Dòng tuyển nổi áp lực sâu QBCDAF; hồ sơ năng lực song ngữ Việt – Anh.",
  },
]

const factoryPoints = [
  `Diện tích nhà xưởng [xx] m²`,
  "16 kỹ sư, công nhân lành nghề",
  "Giao hàng trong 30 ngày, 2 ngày nếu có sẵn hàng tại xưởng",
  "Kiểm tra chạy thử trước khi xuất xưởng",
]

const factoryGallery = ["Khu gia công", "Khu lắp ráp", "Kho linh kiện", "Chạy thử máy", "Đội kỹ thuật"]

const leaders = [
  { name: "Dương Thanh Hải", role: "Giám đốc, Kỹ sư Cơ khí" },
  { name: "Mai Thị Hoàng My", role: "Kỹ sư Môi trường – Phòng Kỹ thuật" },
  { name: "Đặng Trần Duy", role: "Quản đốc xưởng, Kỹ sư Cơ khí" },
]

const certificates = ["Chứng nhận 1", "Chứng nhận 2", "Chứng nhận 3", "Giải thưởng 1", "Giải thưởng 2"]
const customerLogos = [
  "LG Vina",
  "Sữa Đà Lạt",
  "Cadovimex II",
  "XNK Thủy sản Cửu Long",
  "Tasifish",
  "Vinafish",
  "Baseafood",
  "B'LAOFOOD",
  "Meatdeli Sài Gòn",
  "CPV Food Bình Phước",
]

export const metadata = createMetadata({
  title: `Giới thiệu ${siteConfig.name}`,
  description: `Giới thiệu ${siteConfig.name} - đơn vị thiết kế, sản xuất, lắp đặt và cho thuê máy ép bùn.`,
  path: "/gioi-thieu",
})

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Giới thiệu", path: "/gioi-thieu" },
        ]}
        eyebrow="Về chúng tôi"
        title={`Giới thiệu ${siteConfig.name}`}
        description={`Thành lập năm 2017, ${siteConfig.name} chuyên thiết kế, sản xuất, lắp đặt và cho thuê máy ép bùn trục vít đa đĩa, thiết bị tuyển nổi DAF và các thiết bị cơ khí môi trường khác.`}
        actions={
          <>
            <Button asChild size="lg" className="h-12 bg-gold px-5 text-gold-foreground hover:bg-gold/85">
              <a href="#" data-event="download_catalog" data-event-file="ho-so-nang-luc">
                <DownloadIcon data-icon="inline-start" />
                <span className="sm:hidden">Hồ sơ năng lực</span>
                <span className="hidden sm:inline">Tải hồ sơ năng lực</span>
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
                <span className="sm:hidden">Video</span>
                <span className="hidden sm:inline">Xem video</span>
              </a>
            </Button>
          </>
        }
      />

      <div className="container-page flex flex-col gap-20 py-16">
        <dl className="grid grid-cols-2 gap-6 divide-border rounded-2xl border bg-card p-6 shadow-[0_18px_44px_rgba(15,61,35,.14)] md:p-8 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1 lg:pl-6 lg:first:pl-0">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="story-title" className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <ImagePlaceholder label="Ảnh văn phòng / đội ngũ" className="aspect-[4/3] w-full" />
            <ImagePlaceholder
              label="Ảnh công trình"
              className="absolute -right-4 -bottom-6 aspect-[4/3] w-2/3 rounded-xl ring-4 ring-background md:-right-8"
            />
            <span className="absolute -top-4 -right-4 flex flex-col items-center justify-center rounded-xl bg-gold px-4 py-2.5 text-center text-gold-foreground shadow-md">
              <span className="text-base font-extrabold">2017</span>
              <span className="text-[10px] leading-tight">Năm thành lập</span>
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Câu chuyện
            </span>
            <h2 id="story-title" className="text-2xl font-bold md:text-[2rem]">
              Từ xưởng cơ khí nhỏ đến đơn vị sản xuất máy ép bùn
            </h2>
            <p className="text-muted-foreground">
              {siteConfig.name} được thành lập ngày 14/02/2017 tại TP. Hồ Chí Minh bởi ông Dương Thanh Hải, kỹ
              sư cơ khí, với định hướng tự chủ thiết kế và chế tạo máy móc xử lý nước thải thay vì chỉ phân
              phối thiết bị nhập khẩu.
            </p>
            <p className="text-muted-foreground">
              Sau hơn 9 năm, công ty tập trung vào máy ép bùn trục vít đa đĩa, thiết bị tuyển nổi DAF, lược rác
              và máy tách phân, phục vụ các nhà máy thủy sản, thực phẩm, sữa, dược phẩm, chăn nuôi và trạm xử
              lý nước thải tập trung tại khu công nghiệp trên cả nước.
            </p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {storyPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-semibold">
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
              Định hướng
            </span>
            <h2 id="orientation-title" className="text-2xl font-bold md:text-[2rem]">
              Tầm nhìn, sứ mệnh và giá trị
            </h2>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {orientation.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-3 rounded-xl border p-6">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="milestones-title" className="flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Hành trình
            </span>
            <h2 id="milestones-title" className="text-2xl font-bold md:text-[2rem]">
              Các cột mốc phát triển
            </h2>
          </div>
          <ol className="relative flex flex-col gap-10 pl-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pl-0 lg:grid-cols-5">
            <span aria-hidden className="absolute top-0 bottom-0 left-6 w-0.5 bg-primary sm:hidden" />
            {milestones.map((milestone, index) => (
              <li
                key={milestone.title}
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
              Năng lực sản xuất
            </span>
            <h2 id="factory-title" className="text-2xl font-bold text-brand-dark-foreground md:text-[2rem]">
              Nhà xưởng và đội ngũ kỹ thuật
            </h2>
            <p className="text-brand-dark-foreground/80">
              Thiết bị {siteConfig.name} được thiết kế và gia công tại xưởng cơ khí riêng, từ cắt – chấn – lốc
              – hàn Inox 304 đến lắp ráp, đấu nối tủ điện và chạy thử trước khi xuất xưởng.
            </p>
            <ul className="flex flex-col gap-2">
              {factoryPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-semibold">
                  <span aria-hidden className="size-2 shrink-0 rounded-full bg-gold" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-first grid grid-cols-2 gap-3 lg:order-none">
            <ImagePlaceholder tone="dark" label="Toàn cảnh xưởng" className="col-span-2 aspect-video" />
            {factoryGallery.map((label, index) => (
              <ImagePlaceholder
                key={label}
                tone="dark"
                label={label}
                className={cn("aspect-[4/3]", index >= 2 && "hidden lg:block")}
              />
            ))}
          </div>
        </section>

        <section
          aria-label="Thông điệp giám đốc"
          className="grid gap-8 rounded-2xl bg-surface p-8 md:grid-cols-[280px_1fr] md:p-12"
        >
          <ImagePlaceholder
            label="Ảnh chân dung giám đốc"
            className="hidden aspect-[4/5] w-full md:block"
          />
          <figure className="flex flex-col justify-center gap-4">
            <span aria-hidden className="font-serif text-6xl leading-none text-gold">
              “
            </span>
            <div className="flex items-start gap-3 md:block">
              <ImagePlaceholder
                label="Ảnh chân dung giám đốc"
                className="size-14 shrink-0 rounded-full [&>span]:hidden md:hidden"
              />
              <blockquote className="-mt-4 text-xl leading-relaxed font-semibold text-brand-dark md:mt-0 md:text-2xl">
                Mỗi thiết bị mang tên {siteConfig.name} là một cam kết: bền bỉ, vận hành đơn giản và luôn có
                chúng tôi đồng hành.
              </blockquote>
            </div>
            <figcaption className="text-sm text-muted-foreground">
              <strong className="block text-brand-dark">Dương Thanh Hải</strong>
              Giám đốc {siteConfig.name}, Kỹ sư Cơ khí
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="leaders-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
              <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
              Đội ngũ
            </span>
            <h2 id="leaders-title" className="text-2xl font-bold md:text-[2rem]">
              Ban lãnh đạo
            </h2>
          </div>
          <ul className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
            {leaders.map((leader) => (
              <li
                key={leader.role}
                className="flex w-36 shrink-0 flex-col items-center gap-3 text-center sm:w-auto"
              >
                <ImagePlaceholder label="Ảnh chân dung" className="aspect-square w-full rounded-xl" />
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
              Đối tác
            </span>
            <h2 id="partners-title" className="text-2xl font-bold md:text-[2rem]">
              Chứng nhận và khách hàng tiêu biểu
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {certificates.map((cert) => (
              <li key={cert}>
                <ImagePlaceholder label={cert} className="h-20 w-24 text-[11px]" />
              </li>
            ))}
          </ul>
          <div className="relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F4FAF6] to-transparent"
            />
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F4FAF6] to-transparent"
            />
            <div className="animate-marquee flex w-max gap-4">
              {[...customerLogos, ...customerLogos].map((logo, index) => (
                <ImagePlaceholder
                  key={`${logo}-${index}`}
                  label={logo}
                  className="h-21 w-42.5 shrink-0 text-[11px] [&>span]:hidden"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center gap-6 rounded-2xl bg-primary p-8 text-center text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12 md:text-left">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-primary-foreground md:text-2xl">
              Cùng tìm giải pháp ép bùn phù hợp cho nhà máy của bạn
            </h2>
            <p className="max-w-xl text-primary-foreground/85">Khảo sát miễn phí, báo giá trong ngày.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <Button
              asChild
              size="lg"
              className="h-12 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85"
            >
              <Link href="/lien-he">Liên hệ tư vấn</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="hidden h-12 border-white/85 bg-transparent px-6 text-base text-primary-foreground hover:bg-white/10 hover:text-primary-foreground sm:inline-flex"
            >
              <a href="#" data-event="download_catalog" data-event-file="ho-so-nang-luc">
                <DownloadIcon data-icon="inline-start" />
                Hồ sơ năng lực
              </a>
            </Button>
          </div>
        </section>
      </div>
    </>
  )
}
