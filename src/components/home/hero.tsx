"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { routes } from "@/lib/routes"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type Cta = { label: string; href: string }
type Slide = { tag: string; title: string; desc: string; primaryCta: Cta; secondaryCta: Cta }

/** TODO: replace with `HomePage.slides` from Payload (3–5 slides). */
const slides: Slide[] = [
  {
    tag: "GIẢI PHÁP XỬ LÝ BÙN THẢI TRỌN GÓI",
    title: `${siteConfig.name} – máy ép bùn trục vít đa đĩa & thiết bị tuyển nổi siêu nông`,
    desc: "Tư vấn, sản xuất, lắp đặt máy ép bùn trục vít đa đĩa, thiết bị tuyển nổi siêu nông và thiết bị xử lý nước thải công nghiệp, sinh hoạt.",
    primaryCta: { label: "Nhận báo giá", href: "#bao-gia" },
    secondaryCta: { label: "Về chúng tôi", href: "/gioi-thieu" },
  },
  {
    tag: "DỊCH VỤ",
    title: "Cho thuê thiết bị xử lý nước thải theo dự án",
    desc: "Giao máy, lắp đặt và hỗ trợ kỹ thuật tận nơi. Thời gian thuê linh hoạt.",
    primaryCta: { label: "Xem máy cho thuê", href: routes.rental() },
    secondaryCta: { label: "Nhận báo giá", href: "#bao-gia" },
  },
  {
    tag: "DỰ ÁN ĐÃ BÀN GIAO",
    title: "Đồng hành cùng hàng trăm nhà máy xử lý nước thải",
    desc: "Từ thực phẩm, dệt nhuộm đến hóa chất và khu công nghiệp trên toàn quốc.",
    primaryCta: { label: "Xem sản phẩm", href: "/san-pham" },
    secondaryCta: { label: "Về chúng tôi", href: "/gioi-thieu" },
  },
]

const SLIDE_DURATION = 5000

/**
 * Relative slide offset (`diff` is always 0..total-1, from `(index - active + total) % total`):
 * 0 = the visible slide, total-1 = the one that just exited to the left, anything
 * else = waiting off-screen to the right, ready to slide in next.
 */
function offsetClass(diff: number, total: number) {
  if (diff === 0) return "translate-x-0"
  if (diff === total - 1) return "-translate-x-full"
  return "translate-x-full"
}

/** Hero slider (design-spec "Trang chủ" slide 1): autoplay, slides right→left, Ken-Burns zoom, yellow progress bar. */
export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_DURATION)
    return () => clearInterval(timer)
  }, [active])

  return (
    <section
      aria-label="Giới thiệu nổi bật"
      className="relative h-[420px] overflow-hidden bg-brand-dark md:h-145"
    >
      {slides.map((slide, index) => {
        const diff = (index - active + slides.length) % slides.length
        return (
          <div
            key={slide.title}
            aria-hidden={index !== active}
            className={cn(
              "absolute inset-0 transition-transform duration-700 ease-in-out",
              offsetClass(diff, slides.length)
            )}
          >
            <ImagePlaceholder
              tone="dark"
              label={`Ảnh slide ${index + 1}`}
              className={cn(
                "absolute inset-0 size-full rounded-none transition-transform duration-[9000ms] ease-out",
                index === active && "scale-110"
              )}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/15 to-transparent"
            />

            {/* Text travels with its own slide so it enters/exits together with the background */}
            <div className="relative z-10 container-page flex h-full flex-col justify-center gap-5 text-brand-dark-foreground">
              <div className="flex max-w-xl flex-col gap-4">
                <span className="w-fit rounded-full bg-primary/30 px-3 py-1 text-xs font-extrabold tracking-[0.1em] text-brand-dark-foreground ring-1 ring-white/20">
                  {slide.tag}
                </span>
                {/* One H1 per page: only slide 1's title is the H1, the rest are plain paragraphs.
                    `text-brand-dark-foreground` must be explicit: globals.css hard-codes a dark
                    color on every heading tag, which otherwise wins over the inherited white. */}
                {index === 0 ? (
                  <h1 className="text-2xl leading-tight font-bold text-brand-dark-foreground md:text-[2.75rem]">
                    {slide.title}
                  </h1>
                ) : (
                  <p className="text-2xl leading-tight font-bold text-brand-dark-foreground md:text-[2.75rem]">
                    {slide.title}
                  </p>
                )}
                <p className="max-w-md text-base text-brand-dark-foreground/80 md:text-lg">{slide.desc}</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/85"
                  >
                    <Link href={slide.primaryCta.href}>
                      {slide.primaryCta.label}
                      <ArrowRightIcon data-icon="inline-end" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 border-white/40 bg-transparent px-6 text-base text-brand-dark-foreground hover:bg-white/10 hover:text-brand-dark-foreground"
                  >
                    <Link href={slide.secondaryCta.href}>{slide.secondaryCta.label}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Slide ${index + 1}`}
            aria-current={index === active}
            className="h-1 w-10 overflow-hidden rounded-full bg-white/25"
          >
            {index === active && (
              <span className="block h-full w-full origin-left animate-[bar_5s_linear_both] bg-gold" />
            )}
            {index < active && <span className="block h-full w-full bg-gold" />}
          </button>
        ))}
      </div>
    </section>
  )
}
