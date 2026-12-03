import type { Metadata } from "next"

import { ProductEditForm } from "@/components/admin/product-edit-form"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Thêm sản phẩm – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

/** Session-gated Admin page with no static shell, so it blocks instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export default function AdminNewProductPage() {
  return <ProductEditForm mode="new" />
}
