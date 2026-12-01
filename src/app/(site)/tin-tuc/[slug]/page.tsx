import { notFound } from "next/navigation"
import Link from "next/link"

import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd } from "@/components/seo/json-ld"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { NewsCategoryBadge } from "@/components/shared/news-category-badge"
import { getProductCategory, siteConfig } from "@/config/site"
import { ARTICLE_CATEGORY_LABEL } from "@/features/articles/schema"
import { mockArticles } from "@/features/articles/mock-data"
import { routes } from "@/lib/routes"
import { articleJsonLd, createMetadata } from "@/lib/seo"

const comparisonRows = [
  { label: "Độ khô bùn sau ép", truc: "[…]", bangTai: "[…]" },
  { label: "Chế độ vận hành", truc: "[…]", bangTai: "[…]" },
  { label: "Chi phí đầu tư", truc: "[…]", bangTai: "[…]" },
  { label: "Diện tích lắp đặt", truc: "[…]", bangTai: "[…]" },
  { label: "Phù hợp với", truc: "[…]", bangTai: "[…]" },
]

function getArticle(slug: string) {
  return mockArticles.find((article) => article.slug === slug) ?? null
}

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its article, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export function generateStaticParams() {
  return mockArticles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: PageProps<"/tin-tuc/[slug]">) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}

  return createMetadata({
    title: article.title,
    description: article.excerpt ?? undefined,
    path: routes.article(slug),
    type: "article",
  })
}

export default async function ArticlePage({ params }: PageProps<"/tin-tuc/[slug]">) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const isComparison = slug === "so-sanh-may-ep-bun-truc-vit-da-dia-va-bang-tai"
  const relatedCategory = getProductCategory("may-ep-bun-truc-vit-da-dia")
  if (!relatedCategory) notFound()
  const popularArticles = [...mockArticles]
    .filter((a) => a.slug !== slug)
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
  const path = routes.article(slug)

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Trang chủ", path: "/" },
          { name: "Tin tức", path: routes.news() },
          { name: ARTICLE_CATEGORY_LABEL[article.category], path: routes.newsCategory(article.category) },
          { name: article.title, path },
        ]}
      />

      <div className="container-page grid grid-cols-1 gap-8 pb-16 lg:grid-cols-[1.9fr_1fr] lg:items-start">
        <article className="flex min-w-0 flex-col gap-4.5 text-base leading-relaxed text-foreground/80">
          <NewsCategoryBadge category={article.category} />
          {/* One H1 per page, containing the article's primary keyword */}
          <h1 className="text-2xl leading-tight font-bold text-foreground md:text-3xl">{article.title}</h1>
          <p className="border-b pb-3.5 text-sm text-muted-foreground">
            Tác giả: <strong className="text-brand-dark">[Tên tác giả]</strong> · Đăng [ngày] · Cập nhật
            [ngày]
          </p>
          <p className="font-bold text-brand-dark">{article.excerpt}</p>

          {isComparison ? (
            <>
              <details open className="overflow-hidden rounded-lg border md:[&_summary]:pointer-events-none">
                <summary className="cursor-pointer list-none bg-surface px-4.5 py-2.5 font-bold text-brand-dark marker:content-none">
                  Mục lục
                </summary>
                <ol className="flex list-decimal flex-col gap-2 px-9 py-3 text-sm">
                  <li>
                    <a href="#c1" className="hover:text-primary">
                      Nguyên lý hoạt động
                    </a>
                  </li>
                  <li>
                    <a href="#c2" className="hover:text-primary">
                      Bảng so sánh nhanh
                    </a>
                  </li>
                  <li>
                    <a href="#c3" className="hover:text-primary">
                      Nên chọn loại nào?
                    </a>
                  </li>
                </ol>
              </details>

              <ImagePlaceholder label="Ảnh minh họa có alt mô tả" className="h-72 w-full md:h-96" />

              <h2 id="c1" className="scroll-mt-20 text-xl font-bold text-foreground md:text-2xl">
                1. Nguyên lý hoạt động
              </h2>
              <p>[Nội dung…]</p>

              <h2 id="c2" className="scroll-mt-20 text-xl font-bold text-foreground md:text-2xl">
                2. Bảng so sánh nhanh
              </h2>
              <p className="text-xs text-muted-foreground md:hidden">← Vuốt ngang để xem đủ bảng →</p>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full min-w-[480px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="px-3.5 py-3 text-left font-semibold">Tiêu chí</th>
                      <th className="px-3.5 py-3 text-left font-semibold">Trục vít đa đĩa</th>
                      <th className="px-3.5 py-3 text-left font-semibold">Băng tải</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.label} className="border-t">
                        <th scope="row" className="px-3.5 py-3 text-left font-semibold text-brand-dark">
                          {row.label}
                        </th>
                        <td className="px-3.5 py-3">{row.truc}</td>
                        <td className="px-3.5 py-3">{row.bangTai}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 id="c3" className="scroll-mt-20 text-xl font-bold text-foreground md:text-2xl">
                3. Nên chọn loại nào?
              </h2>
              <p>
                [Nội dung… liên kết tới{" "}
                <Link href={routes.category("may-ep-bun-truc-vit-da-dia")} className="text-primary underline">
                  máy ép bùn trục vít đa đĩa
                </Link>
                .]
              </p>
            </>
          ) : (
            <>
              <ImagePlaceholder label="Ảnh minh họa có alt mô tả" className="h-72 w-full md:h-96" />
              <h2 className="text-xl font-bold text-foreground md:text-2xl">[Nội dung chính]</h2>
              <p>[Nội dung bài viết nằm sẵn trong HTML để tốt cho SEO.]</p>
              <h2 className="text-xl font-bold text-foreground md:text-2xl">[Kết luận]</h2>
              <p>
                [Nội dung… liên kết tới{" "}
                <Link href={routes.category(relatedCategory.slug)} className="text-primary underline">
                  {relatedCategory.name.toLowerCase()}
                </Link>
                .]
              </p>
            </>
          )}

          <aside className="flex flex-wrap items-center gap-4 rounded-xl border-2 border-primary p-4">
            <ImagePlaceholder label="Ảnh SP" className="aspect-[4/3] w-28 shrink-0 rounded-lg" />
            <div className="flex flex-1 flex-col gap-0.5">
              <Link
                href={routes.product(relatedCategory.slug, "model-1")}
                className="text-base font-extrabold text-foreground hover:text-primary"
              >
                {relatedCategory.name} [MODEL 1]
              </Link>
              <span className="text-sm font-bold text-primary">Giá: Liên hệ</span>
            </div>
            <Link
              href={routes.product(relatedCategory.slug, "model-1")}
              className="rounded-lg bg-primary px-4.5 py-2.5 text-sm font-bold text-primary-foreground"
            >
              Xem sản phẩm
            </Link>
          </aside>
        </article>

        <aside className="flex flex-col gap-3 rounded-lg border p-4.5">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-brand-dark">
            <span aria-hidden className="h-5 w-1 rounded-full bg-primary" />
            Tin xem nhiều
          </h2>
          <ol className="flex flex-col divide-y">
            {popularArticles.map((item, index) => (
              <li key={item.slug} className="flex gap-3 py-2.5">
                <span className="w-5 shrink-0 text-lg font-extrabold text-primary">{index + 1}</span>
                <Link
                  href={routes.article(item.slug)}
                  className="text-sm leading-snug font-semibold hover:text-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.excerpt ?? "",
          path,
          authorName: siteConfig.name,
          publishedAt: article.createdAt,
        })}
      />
    </>
  )
}
