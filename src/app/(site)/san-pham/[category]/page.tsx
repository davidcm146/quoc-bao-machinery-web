import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRightIcon, ChevronRightIcon, ListFilterIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { JsonLd } from "@/components/seo/json-ld"
import { CategorySidebar } from "@/components/shared/category-sidebar"
import { Pagination } from "@/components/shared/pagination"
import { PageHeader } from "@/components/shared/page-header"
import { ProductCard } from "@/components/shared/product-card"
import { QuoteForm } from "@/components/home/quote-form"
import { getProductCategory, productCategories, productCategoryNav, siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import type { CategorySummary, ProductCategory, ProductSummary } from "@/features/products/schema"
import { routes } from "@/lib/routes"
import { createMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo"

type CategoryPageContent = Pick<ProductCategory, "intro" | "faqs" | "seo"> & {
  products: ProductSummary[]
}

/** Products shown per page (design-spec "CategoryPage" grid). */
const PAGE_SIZE = 6

/**
 * Placeholder content. TODO: replace with a DB query, e.g. getCategoryPage(slug),
 * returning the fields managed in Admin. Wrap it in React `cache()` so metadata
 * and page share one query.
 */
function getCategoryContent(category: CategorySummary): CategoryPageContent {
  return {
    intro: "[Đoạn giới thiệu 2-3 câu có từ khóa chính.]",
    faqs: [
      { question: `${category.name} giá bao nhiêu?`, answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
      { question: "Nên chọn khung bản hay băng tải?", answer: "[Câu trả lời do doanh nghiệp cung cấp.]" },
      {
        question: "Bao lâu thì cần bảo trì, thay vải lọc?",
        answer: "[Câu trả lời do doanh nghiệp cung cấp.]",
      },
    ],
    // Empty SEO fields fall back to name/description in generateMetadata
    seo: { title: `${category.name} - Báo giá, thông số, lắp đặt toàn quốc` },
    products: Array.from({ length: 8 }, (_, i) => ({
      slug: `model-${i + 1}`,
      categorySlug: category.slug,
      name: `${category.name} [MODEL ${i + 1}]`,
      price: null,
      keySpec: {
        label: category.keySpecLabel.label,
        value: "[xx]",
        unit: category.keySpecLabel.unit,
      },
      keySpec2: { label: "Động cơ", value: "[xx]", unit: "kW" },
      rentable: false,
    })),
  }
}

/**
 * Every value is pre-rendered via `generateStaticParams` and the page has no
 * meaningful shell without its category, so block instead of streaming a
 * placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: PageProps<"/san-pham/[category]">) {
  const { category: slug } = await params
  const category = getProductCategory(slug)
  if (!category) return {}

  const { seo } = getCategoryContent(category)
  return createMetadata({
    title: seo.title ?? category.name,
    description: seo.description ?? category.description,
    path: routes.category(category.slug),
  })
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/san-pham/[category]">) {
  const { category: slug } = await params
  const { page: pageParam } = await searchParams
  const category = getProductCategory(slug)
  if (!category) notFound()

  const { intro, products, faqs } = getCategoryContent(category)
  const path = routes.category(category.slug)

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, Number(pageParam) || 1), totalPages)
  const pageProducts = products.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Sản phẩm", path: "/san-pham" },
          { name: category.name, path },
        ]}
        eyebrow="Sản phẩm"
        // One H1 per page, containing the category's primary keyword
        title={category.name}
        description={intro}
        actions={
          <a
            href={siteConfig.contact.hotlineHref}
            className="hidden items-center gap-2 rounded-xl bg-gold px-5 py-3.5 font-bold text-gold-foreground sm:flex"
          >
            Tư vấn chọn máy
          </a>
        }
      />

      <div className="no-scrollbar -mt-px flex gap-2 overflow-x-auto border-b bg-card px-4 py-3 lg:hidden">
        {productCategoryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.href === path ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
              item.href === path
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground"
            )}
          >
            {item.title}
          </Link>
        ))}
      </div>

      <div className="container-page grid grid-cols-1 gap-8 py-16 lg:grid-cols-[260px_1fr]">
        <div className="order-last lg:order-first">
          <CategorySidebar activeHref={path} showFilter />
        </div>

        <div className="flex flex-col gap-6">
          <div className="hidden flex-wrap items-center justify-between gap-3 border-b pb-3 text-sm text-muted-foreground sm:flex">
            <p>
              Tìm thấy <strong className="text-brand-dark">{products.length}</strong> sản phẩm
            </p>
            <label className="flex items-center gap-2">
              Sắp xếp
              <select className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm">
                <option>Mới nhất</option>
                <option>Công suất tăng dần</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2.5 text-sm lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 flex-1 gap-1.5 text-sm font-semibold">
                  <ListFilterIcon className="size-4" aria-hidden />
                  Bộ lọc
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>Bộ lọc</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-5 p-4 pt-0">
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">Diện tích lọc</legend>
                    {["Dưới 20 m²", "20 - 60 m²", "Trên 60 m²"].map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="flex flex-col gap-2.5">
                    <legend className="mb-1 font-bold text-brand-dark">Vận hành</legend>
                    {["Thủy lực tay", "Tự động"].map((option) => (
                      <label key={option} className="flex items-center gap-2.5 text-sm">
                        <input type="checkbox" className="size-4 accent-primary" />
                        {option}
                      </label>
                    ))}
                  </fieldset>
                  <Button type="button" className="h-11">
                    Lọc sản phẩm
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 flex-1 gap-1.5 text-sm font-semibold">
                  <ArrowRightIcon className="size-4 -rotate-90" aria-hidden />
                  Mới nhất
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>Sắp xếp theo</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col p-4 pt-0 text-sm">
                  {["Mới nhất", "Công suất tăng dần"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="rounded-lg px-3 py-2.5 text-left hover:bg-accent"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <ul className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3">
            {pageProducts.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>

          <Pagination basePath={path} totalPages={totalPages} currentPage={currentPage} />

          <div className="flex flex-col items-start gap-3 rounded-xl bg-brand-dark p-5 text-brand-dark-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="font-bold">Cần thuê máy thay vì mua?</p>
            <Link
              href={routes.rental()}
              className="flex items-center gap-1.5 font-semibold text-gold hover:underline"
            >
              Xem máy cho thuê
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>

          {/* Long-form SEO content, server-rendered */}
          <section aria-labelledby="category-about" className="flex flex-col gap-4 rounded-xl border p-6">
            <h2 id="category-about" className="flex items-center gap-2.5 text-xl font-bold">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              {category.name} là gì?
            </h2>
            <p className="text-muted-foreground">
              [Nội dung SEO 300–600 chữ: cấu tạo, nguyên lý, ứng dụng, cách chọn công suất.]
            </p>

            <h2 className="mt-2 flex items-center gap-2.5 text-xl font-bold">
              <span aria-hidden className="h-5.5 w-1 rounded-full bg-primary" />
              Câu hỏi thường gặp
            </h2>
            {/* Native <details>: answers stay in the HTML for crawlers, works without JS */}
            <div className="flex flex-col divide-y">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-brand-dark">
                    <ChevronRightIcon
                      className="size-4 shrink-0 transition-transform group-open:rotate-90"
                      aria-hidden
                    />
                    {faq.question}
                  </summary>
                  <p className="pt-2 pl-6 text-sm text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <Card id="bao-gia" className="scroll-mt-20 border-2 border-primary lg:hidden">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-brand-dark">Yêu cầu báo giá nhanh</CardTitle>
            </CardHeader>
            <CardContent>
              <QuoteForm productName={category.name} />
            </CardContent>
          </Card>
        </div>
      </div>

      <JsonLd
        data={[
          itemListJsonLd(
            products.map((p) => ({ name: p.name, path: routes.product(p.categorySlug, p.slug) }))
          ),
          faqJsonLd(faqs),
        ]}
      />
    </>
  )
}
