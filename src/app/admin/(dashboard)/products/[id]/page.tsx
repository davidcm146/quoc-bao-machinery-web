import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { ProductEditForm } from "@/components/admin/product-edit-form"
import { mockAdminProducts } from "@/features/admin/mock-data"
import { siteConfig } from "@/config/site"

/** Every id is pre-rendered via `generateStaticParams`; block instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export function generateStaticParams() {
  return mockAdminProducts.map((product) => ({ id: product.id }))
}

export async function generateMetadata({
  params,
}: PageProps<"/admin/products/[id]">): Promise<Metadata> {
  const { id } = await params
  const product = mockAdminProducts.find((p) => p.id === id)
  return {
    title: `${product?.name ?? "Sửa sản phẩm"} – Quản trị ${siteConfig.name}`,
    robots: { index: false, follow: false },
  }
}

export default async function AdminEditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params
  const product = mockAdminProducts.find((p) => p.id === id)
  if (!product) notFound()

  return <ProductEditForm mode="edit" name={product.name} code={product.code} />
}
