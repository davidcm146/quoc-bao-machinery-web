import type { Metadata } from "next"

import { ProductEditForm } from "@/components/admin/product-edit-form"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Thêm sản phẩm – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

export default function AdminNewProductPage() {
  return <ProductEditForm mode="new" />
}
