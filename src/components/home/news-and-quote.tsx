import Link from "next/link"
import { PhoneIcon } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { SectionHeading } from "@/components/shared/section-heading"
import { QuoteForm } from "@/components/home/quote-form"
import { siteConfig } from "@/config/site"
import type { ArticleSummary } from "@/features/articles/schema"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

const dateFormat = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" })

/** TODO: replace with the latest articles from the database. Placeholders have no date yet. */
const articles: (Omit<ArticleSummary, "category" | "createdAt"> & { createdAt: Date | null })[] = [
  {
    title: "Máy ép bùn trục vít đa đĩa: nguyên lý hoạt động và ưu điểm",
    slug: "may-ep-bun-truc-vit-da-dia-nguyen-ly-va-uu-diem",
    excerpt: "Vì sao dòng máy trục vít đa đĩa ít tắc nghẽn, tiết kiệm nước rửa và xử lý được nhiều loại bùn.",
    createdAt: null,
    image: null,
  },
  {
    title: "Tuyển nổi siêu nông khác gì bể tuyển nổi truyền thống?",
    slug: "tuyen-noi-sieu-nong-khac-gi-tuyen-noi-truyen-thong",
    excerpt: "So sánh hiệu suất tách dầu mỡ, chất rắn lơ lửng và diện tích lắp đặt giữa hai giải pháp.",
    createdAt: null,
    image: null,
  },
  {
    title: "Bảo trì máy ép bùn trục vít đa đĩa đúng cách",
    slug: "bao-tri-may-ep-bun-truc-vit-da-dia",
    excerpt: "Checklist bảo trì định kỳ giúp máy vận hành ổn định và kéo dài tuổi thọ.",
    createdAt: null,
    image: null,
  },
]

export function NewsAndQuote() {
  return (
    <section className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <SectionHeading id="news-title" title="Tin tức & kiến thức" href="/kien-thuc" />
        <ul className="flex flex-col gap-5">
          {articles.map((article, index) => (
            <li key={article.slug} data-reveal style={revealDelay(index)}>
              <article className="group relative grid grid-cols-[7rem_1fr] gap-4 sm:grid-cols-[10rem_1fr]">
                <ImagePlaceholder label="Ảnh" className="aspect-[4/3]" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="line-clamp-2 text-base font-bold">
                    <Link
                      href={routes.article(article.slug)}
                      className="group-hover:text-primary after:absolute after:inset-0"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="line-clamp-2 hidden text-sm text-muted-foreground sm:block">
                    {article.excerpt}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {article.createdAt ? (
                      <time dateTime={article.createdAt.toISOString()}>
                        {dateFormat.format(article.createdAt)}
                      </time>
                    ) : (
                      "[Ngày đăng]"
                    )}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <Card id="bao-gia" data-reveal style={revealDelay(1)} className="scroll-mt-24 border-2 border-primary">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-brand-dark">Yêu cầu báo giá nhanh</CardTitle>
          <CardDescription>
            Để lại thông tin, kỹ sư sẽ gọi lại tư vấn trong giờ làm việc. Hoặc gọi ngay{" "}
            <a
              href={siteConfig.contact.hotlineHref}
              className="inline-flex items-center gap-1 font-semibold text-primary"
            >
              <PhoneIcon className="size-3.5" aria-hidden />
              {siteConfig.contact.hotline}
            </a>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuoteForm />
        </CardContent>
      </Card>
    </section>
  )
}
