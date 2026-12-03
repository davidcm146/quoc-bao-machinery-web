import Link from "next/link"
import type { Metadata } from "next"

import { listArticles } from "@/features/articles/queries"
import { listCustomerRequests } from "@/features/customer-requests/queries"
import { listProducts } from "@/features/products/queries"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Tìm kiếm – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

/** Session-gated Admin page with no static shell, so it blocks instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

const RESULTS_PER_SECTION = 8

export default async function AdminSearchPage({ searchParams }: PageProps<"/admin/search">) {
  const { q } = await searchParams
  const query = typeof q === "string" ? q.trim() : ""

  const [products, posts, leads] = query
    ? await Promise.all([
        listProducts({ search: query, pageSize: RESULTS_PER_SECTION }),
        listArticles({ search: query, pageSize: RESULTS_PER_SECTION }),
        listCustomerRequests({ search: query, pageSize: RESULTS_PER_SECTION }),
      ])
    : [null, null, null]

  const totalResults = (products?.total ?? 0) + (posts?.total ?? 0) + (leads?.total ?? 0)

  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-dark">Tìm kiếm</h1>
        <p className="text-sm text-[#4B6354]">
          {query ? `${totalResults} kết quả cho "${query}"` : "Nhập từ khóa ở ô tìm kiếm phía trên."}
        </p>
      </div>

      {query && totalResults === 0 && (
        <div className="rounded-[14px] border border-dashed border-[#D3E6D9] bg-white p-10 text-center text-sm text-[#7A9384]">
          Không tìm thấy sản phẩm, tin tức hay khách hàng nào khớp với &quot;{query}&quot;.
        </div>
      )}

      {products && products.total > 0 && (
        <section className="rounded-[14px] border border-[#E1ECE4] bg-white">
          <h2 className="border-b border-[#E1ECE4] p-4.5 text-[17px] font-bold text-brand-dark">
            Sản phẩm ({products.total})
          </h2>
          <ul className="divide-y divide-[#EEF4F0]">
            {products.items.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/admin/products/${product.id}`}
                  className="flex items-center justify-between gap-3 p-4.5 text-sm hover:bg-[#F4FAF6]"
                >
                  <span className="font-semibold text-brand-dark">{product.nameVi}</span>
                  <span className="text-xs text-[#7A9384]">{product.categoryName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {posts && posts.total > 0 && (
        <section className="rounded-[14px] border border-[#E1ECE4] bg-white">
          <h2 className="border-b border-[#E1ECE4] p-4.5 text-[17px] font-bold text-brand-dark">
            Tin tức ({posts.total})
          </h2>
          <ul className="divide-y divide-[#EEF4F0]">
            {posts.items.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="flex items-center justify-between gap-3 p-4.5 text-sm hover:bg-[#F4FAF6]"
                >
                  <span className="font-semibold text-brand-dark">{post.titleVi}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {leads && leads.total > 0 && (
        <section className="rounded-[14px] border border-[#E1ECE4] bg-white">
          <h2 className="border-b border-[#E1ECE4] p-4.5 text-[17px] font-bold text-brand-dark">
            Khách hàng ({leads.total})
          </h2>
          <ul className="divide-y divide-[#EEF4F0]">
            {leads.items.map((lead) => (
              <li key={lead.id}>
                <Link
                  href="/admin/leads"
                  className="flex items-center justify-between gap-3 p-4.5 text-sm hover:bg-[#F4FAF6]"
                >
                  <span className="font-semibold text-brand-dark">{lead.customerName}</span>
                  <span className="text-xs text-[#7A9384]">{lead.phone}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
