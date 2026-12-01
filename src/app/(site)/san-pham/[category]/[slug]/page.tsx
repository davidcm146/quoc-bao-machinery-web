import { notFound } from "next/navigation"
import Link from "next/link"
import { CheckIcon, DownloadIcon, MessageCircleIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd } from "@/components/seo/json-ld"
import { FaqList } from "@/components/shared/faq-list"
import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { ProductCard } from "@/components/shared/product-card"
import { SpecTable } from "@/components/shared/spec-table"
import { QuoteForm } from "@/components/home/quote-form"
import { ProductGallery } from "@/components/product/product-gallery"
import { getProductCategory, productCategories, siteConfig } from "@/config/site"
import type { ProductSummary } from "@/features/products/schema"
import type { FaqItem } from "@/types/common"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, productJsonLd } from "@/lib/seo"

/** Machine categories that can also be rented (design-spec "RentalInfo"), kept in sync with rental-mock-data.ts. */
const RENTABLE_CATEGORIES = new Set([
  "may-ep-bun-truc-vit-da-dia",
  "may-ep-bun-bang-tai",
  "thiet-bi-tuyen-noi-sieu-nong",
])
const MODELS_PER_CATEGORY = 8

/**
 * TODO: replace with real specs per category from the business. Generic
 * placeholder labels per machine family until then.
 */
const KEY_SPECS: Record<string, { label: string; value: string; unit?: string }[]> = {
  "may-ep-bun-truc-vit-da-dia": [
    { label: "Công suất", value: "[xx]", unit: "kg DS/h" },
    { label: "Số đĩa ép", value: "[xx]", unit: "đĩa" },
    { label: "Động cơ", value: "[xx]", unit: "kW" },
    { label: "Tốc độ quay", value: "[xx]", unit: "vòng/ph" },
  ],
  "may-ep-bun-bang-tai": [
    { label: "Khổ băng", value: "[xx]", unit: "mm" },
    { label: "Tốc độ băng", value: "[xx]", unit: "m/ph" },
    { label: "Động cơ", value: "[xx]", unit: "kW" },
    { label: "Công suất xử lý", value: "[xx]", unit: "kg DS/h" },
  ],
  "thiet-bi-tuyen-noi-sieu-nong": [
    { label: "Lưu lượng xử lý", value: "[xx]", unit: "m³/h" },
    { label: "Chiều cao bể", value: "[xx]", unit: "mm" },
    { label: "Công suất máy nén khí", value: "[xx]", unit: "kW" },
    { label: "Hiệu suất tách", value: "[xx]", unit: "%" },
  ],
  "thiet-bi-tuyen-noi-ap-luc-sau": [
    { label: "Lưu lượng xử lý", value: "[xx]", unit: "m³/h" },
    { label: "Áp lực bão hòa khí", value: "[xx]", unit: "bar" },
    { label: "Công suất", value: "[xx]", unit: "kW" },
    { label: "Tải trọng bề mặt", value: "[xx]", unit: "m³/m²/h" },
  ],
  "thiet-bi-luoc-rac-tinh": [
    { label: "Kích thước khe lọc", value: "[xx]", unit: "mm" },
    { label: "Lưu lượng xử lý", value: "[xx]", unit: "m³/h" },
    { label: "Động cơ", value: "[xx]", unit: "kW" },
    { label: "Vật liệu", value: "[Vật liệu]" },
  ],
  "thiet-bi-luoc-rac-chong-quay": [
    { label: "Kích thước khe lọc", value: "[xx]", unit: "mm" },
    { label: "Lưu lượng xử lý", value: "[xx]", unit: "m³/h" },
    { label: "Động cơ", value: "[xx]", unit: "kW" },
    { label: "Vật liệu", value: "[Vật liệu]" },
  ],
  "thiet-bi-phan-ung-sieu-toc": [
    { label: "Lưu lượng xử lý", value: "[xx]", unit: "m³/h" },
    { label: "Thời gian lưu", value: "[xx]", unit: "phút" },
    { label: "Động cơ khuấy", value: "[xx]", unit: "kW" },
    { label: "Vật liệu bồn", value: "[Vật liệu]" },
  ],
}

function buildSpecRows(categorySlug: string, modelLabel: string) {
  // Builds the full spec table from the same per-category key specs shown
  // above the fold (KEY_SPECS), plus the dimensions every machine needs.
  const categorySpecs = (KEY_SPECS[categorySlug] ?? []).map((spec) => ({
    label: spec.unit ? `${spec.label} (${spec.unit})` : spec.label,
    value: "[giá trị]",
  }))
  return [
    { label: "Model", value: modelLabel },
    ...categorySpecs,
    { label: "Kích thước D×R×C (mm)", value: "[giá trị]" },
    { label: "Trọng lượng (kg)", value: "[giá trị]" },
  ]
}

const FAQS: FaqItem[] = [
  { question: "Máy phù hợp lưu lượng bùn bao nhiêu?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
  { question: "Thời gian giao hàng và lắp đặt?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
]

function modelName(categoryName: string, n: number) {
  return `${categoryName} [MODEL ${n}]`
}

function getProductContent(categorySlug: string, slug: string) {
  const match = /^model-(\d+)$/.exec(slug)
  if (!match) return null
  const n = Number(match[1])
  if (n < 1 || n > MODELS_PER_CATEGORY) return null

  const category = getProductCategory(categorySlug)
  if (!category) return null

  const isRentable = RENTABLE_CATEGORIES.has(categorySlug) && n <= 2
  const name = modelName(category.name, n)

  const related: ProductSummary[] = Array.from({ length: MODELS_PER_CATEGORY }, (_, i) => i + 1)
    .filter((m) => m !== n)
    .slice(0, 4)
    .map((m) => ({
      slug: `model-${m}`,
      categorySlug,
      name: modelName(category.name, m),
      image: null,
    }))

  return {
    category,
    name,
    code: "[MÃ]",
    origin: "[XUẤT XỨ]",
    isRentable,
    keySpecs: KEY_SPECS[categorySlug] ?? [],
    specRows: buildSpecRows(categorySlug, name),
    faqs: FAQS,
    related,
  }
}

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its product, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export function generateStaticParams() {
  return productCategories.flatMap((category) =>
    Array.from({ length: MODELS_PER_CATEGORY }, (_, i) => ({
      category: category.slug,
      slug: `model-${i + 1}`,
    }))
  )
}

export async function generateMetadata({ params }: PageProps<"/san-pham/[category]/[slug]">) {
  const { category: categorySlug, slug } = await params
  const content = getProductContent(categorySlug, slug)
  if (!content) return {}

  return createMetadata({
    title: `${content.name} - Báo giá, thông số, lắp đặt`,
    description: `${content.name}: thông số kỹ thuật, báo giá và lắp đặt tận nơi. Khảo sát miễn phí, bảo hành ${siteConfig.warrantyMonths} tháng.`,
    path: routes.product(categorySlug, slug),
  })
}

export default async function ProductPage({ params }: PageProps<"/san-pham/[category]/[slug]">) {
  const { category: categorySlug, slug } = await params
  const content = getProductContent(categorySlug, slug)
  if (!content) notFound()

  const { category, name, code, origin, isRentable, keySpecs, specRows, faqs, related } = content
  const path = routes.product(categorySlug, slug)
  const rentalHref = `${routes.rental()}#yeu-cau-thue`

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Trang chủ", path: "/" },
          { name: "Sản phẩm", path: "/san-pham" },
          { name: category.name, path: routes.category(category.slug) },
          { name, path },
        ]}
      />

      <div className="container-page flex flex-col gap-10 pb-16">
        <section className="grid gap-7 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:items-start">
          <ProductGallery images={["1", "2", "3"]} hasVideo />

          <div className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-2 sm:hidden">
              <Badge variant="secondary" className="bg-accent text-primary">
                Còn hàng
              </Badge>
              {isRentable && <Badge className="bg-gold text-gold-foreground">Có cho thuê</Badge>}
            </div>
            {/* One H1 per page, containing the product's primary keyword */}
            <h1 className="text-2xl leading-tight font-bold md:text-3xl">{name}</h1>
            <p className="hidden flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground sm:flex">
              <span>Mã: {code}</span>
              <span>· Xuất xứ: {origin}</span>
              <span>·</span>
              <span className="font-semibold text-primary">Còn hàng</span>
              {isRentable && (
                <>
                  <span>·</span>
                  <Badge className="bg-gold text-gold-foreground">Có cho thuê</Badge>
                </>
              )}
            </p>
            <p className="text-sm text-muted-foreground sm:hidden">
              <span>Mã: {code}</span> · <span>Xuất xứ: {origin}</span>
            </p>

            <ul className="grid grid-cols-2 gap-1.5 text-sm sm:flex sm:flex-col">
              {keySpecs.map((spec) => (
                <li key={spec.label}>
                  {spec.label}: {spec.value}
                  {spec.unit && ` ${spec.unit}`}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-2 rounded-lg bg-surface px-4.5 py-3.5">
              <span className="text-sm text-muted-foreground">Giá bán</span>
              <strong className="text-2xl text-primary">Liên hệ</strong>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="lg" className="h-12 flex-1 text-base">
                <Link href="#bao-gia">Nhận báo giá</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="h-12 flex-1 bg-zalo text-base text-zalo-foreground hover:bg-zalo/85"
              >
                <a href={siteConfig.contact.zaloHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircleIcon data-icon="inline-start" />
                  Chat Zalo
                </a>
              </Button>
              {isRentable && (
                <Button asChild size="lg" variant="outline" className="h-11 w-full text-base">
                  <Link href={rentalHref}>Hỏi thuê máy này</Link>
                </Button>
              )}
            </div>

            <a href="#" className="flex w-fit items-center gap-1.5 font-semibold text-primary">
              <DownloadIcon className="size-4" aria-hidden />
              Tải catalog PDF
            </a>
          </div>

          <aside className="rounded-xl border p-4.5 sm:flex sm:flex-col sm:gap-3.5">
            <a
              href={siteConfig.contact.hotlineHref}
              className="hidden flex-col gap-0.5 rounded-lg bg-primary px-4 py-3.5 text-primary-foreground sm:flex"
            >
              <span className="text-xs text-primary-foreground/80">Gọi tư vấn</span>
              <strong className="text-lg">{siteConfig.contact.hotline}</strong>
            </a>
            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              {[
                "Khảo sát miễn phí",
                "Lắp đặt tận nơi",
                `Bảo hành ${siteConfig.warrantyMonths} tháng`,
                "Sẵn linh kiện",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm sm:gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-primary sm:size-8">
                    <CheckIcon className="size-3.5 sm:size-4" aria-hidden />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </section>

        <nav
          aria-label="Nội dung sản phẩm"
          className="sticky top-16 z-30 flex overflow-hidden rounded-lg bg-primary font-semibold md:top-28 lg:top-0"
        >
          <a
            href="#mo-ta"
            className="flex-1 bg-brand-dark px-2.5 py-3 text-center text-primary-foreground sm:px-5 sm:py-3.5"
          >
            Mô tả
          </a>
          <a
            href="#thong-so"
            className="flex-1 px-2.5 py-3 text-center text-primary-foreground hover:bg-brand-dark/50 sm:px-5 sm:py-3.5"
          >
            <span className="sm:hidden">Thông số</span>
            <span className="hidden sm:inline">Thông số kỹ thuật</span>
          </a>
          <a
            href="#hoi-dap"
            className="flex-1 px-2.5 py-3 text-center text-primary-foreground hover:bg-brand-dark/50 sm:px-5 sm:py-3.5"
          >
            Hỏi đáp
          </a>
        </nav>

        <section
          id="mo-ta"
          className="flex scroll-mt-32 flex-col gap-3 text-base leading-relaxed text-foreground/80"
        >
          <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            Mô tả {name}
          </h2>
          <p>[Cấu tạo, nguyên lý, ứng dụng. Nội dung nằm sẵn trong HTML.]</p>
          <ImagePlaceholder label="Ảnh / video minh họa trong bài mô tả" className="h-64 w-full md:h-80" />
        </section>

        <section id="thong-so" className="flex scroll-mt-32 flex-col gap-3">
          <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            Thông số kỹ thuật
          </h2>
          <SpecTable rows={specRows} header={{ label: "Thông số", value: "Giá trị" }} />
        </section>

        <section id="hoi-dap" className="flex scroll-mt-32 flex-col gap-1">
          <h2 className="mb-2 flex items-center gap-2.5 text-xl font-bold md:text-2xl">
            <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
            Hỏi đáp
          </h2>
          <FaqList items={faqs} />
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2.5">
            <h2 className="flex items-center gap-2.5 text-xl font-bold md:text-2xl">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              Sản phẩm liên quan
            </h2>
            <Link
              href={routes.category(category.slug)}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {related.map((product) => (
              <li key={`${product.categorySlug}-${product.slug}`} className="w-40 shrink-0 sm:w-auto">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>

        <Card id="bao-gia" className="scroll-mt-32 border-2 border-primary">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-brand-dark">Nhận báo giá {name}</CardTitle>
          </CardHeader>
          <CardContent>
            <QuoteForm productId={`${categorySlug}/${slug}`} productName={name} />
          </CardContent>
        </Card>
      </div>

      <JsonLd
        data={[
          productJsonLd({
            name,
            description: `${name}: thông số kỹ thuật, báo giá và lắp đặt tận nơi.`,
            path,
            images: ["/opengraph-image"],
            sku: code !== "[MÃ]" ? code : undefined,
          }),
          faqJsonLd(faqs),
        ]}
      />
    </>
  )
}
