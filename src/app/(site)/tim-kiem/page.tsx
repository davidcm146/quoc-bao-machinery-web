import { Suspense } from "react"
import Link from "next/link"
import { SearchXIcon } from "lucide-react"

import { HeaderSearch } from "@/components/layout/header-search"
import { PageHeader } from "@/components/shared/page-header"
import { productCategoryNav } from "@/config/site"
import { createMetadata } from "@/lib/seo"

export const metadata = createMetadata({ title: "Tìm kiếm", path: "/tim-kiem", noIndex: true })

/** Reads `searchParams`, so it renders inside its own Suspense boundary (Cache Components). */
async function SearchResult({ searchParams }: { searchParams: PageProps<"/tim-kiem">["searchParams"] }) {
  const { q } = await searchParams
  const query = typeof q === "string" ? q.trim() : ""

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-10 text-center">
      <SearchXIcon className="size-8 text-muted-foreground" aria-hidden />
      {query ? (
        <p className="text-muted-foreground">
          Không tìm thấy kết quả cho <strong className="text-brand-dark">&quot;{query}&quot;</strong>. Thử tìm
          theo tên danh mục bên dưới.
        </p>
      ) : (
        <p className="text-muted-foreground">Nhập từ khóa để tìm sản phẩm hoặc bài viết.</p>
      )}
    </div>
  )
}

export default function SearchPage({ searchParams }: PageProps<"/tim-kiem">) {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Tìm kiếm", path: "/tim-kiem" },
        ]}
        eyebrow="Tìm kiếm"
        title="Tìm kiếm"
      />

      <div className="container-page flex flex-col gap-8 py-16">
        <HeaderSearch className="max-w-xl" />

        <Suspense fallback={<div className="h-44 animate-pulse rounded-xl border border-dashed" />}>
          <SearchResult searchParams={searchParams} />
        </Suspense>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">Duyệt theo danh mục sản phẩm</h2>
          <ul className="flex flex-wrap gap-2.5">
            {productCategoryNav.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="rounded-full border px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
