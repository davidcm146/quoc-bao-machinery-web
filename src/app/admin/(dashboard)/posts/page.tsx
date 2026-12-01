import type { Metadata } from "next"

import { PostsList } from "@/components/admin/posts-list"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Tin tức – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

export default function AdminPostsPage() {
  return <PostsList />
}
