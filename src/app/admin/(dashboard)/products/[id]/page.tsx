import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { ProductEditForm } from "@/components/admin/product-edit-form"
import { getProductById } from "@/features/products/queries"
import { siteConfig } from "@/config/site"
import { connection } from "next/server"

/** `id` comes from the database and isn't enumerable at build time; this is an
 * authenticated Admin page with no static shell, so it blocks instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export async function generateMetadata({
  params,
}: PageProps<"/admin/products/[id]">): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)
  return {
    title: `${product?.nameVi ?? "Sửa sản phẩm"} – Quản trị ${siteConfig.name}`,
    robots: { index: false, follow: false },
  }
}

export default async function AdminEditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  await connection()
  const { id } = await params
  const product = await getProductById(id)
  if (!product) notFound()

  return <ProductEditForm mode="edit" product={product} />
}
