import type { Metadata } from "next"

import { PostEditForm } from "@/components/admin/post-edit-form"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Đăng tin mới – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

export default function AdminNewPostPage() {
  return <PostEditForm mode="new" />
}
