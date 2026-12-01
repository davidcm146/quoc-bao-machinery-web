import type { Metadata } from "next"

import { ProductsList } from "@/components/admin/products-list"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Sản phẩm – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

export default function AdminProductsPage() {
  return <ProductsList />
}
