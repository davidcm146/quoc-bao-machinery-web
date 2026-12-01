import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { PostEditForm } from "@/components/admin/post-edit-form"
import { mockAdminPosts } from "@/features/admin/mock-data"
import { siteConfig } from "@/config/site"

/** Every id is pre-rendered via `generateStaticParams`; block instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export function generateStaticParams() {
  return mockAdminPosts.map((post) => ({ id: post.id }))
}

export async function generateMetadata({
  params,
}: PageProps<"/admin/posts/[id]">): Promise<Metadata> {
  const { id } = await params
  const post = mockAdminPosts.find((p) => p.id === id)
  return {
    title: `${post?.title ?? "Sửa tin"} – Quản trị ${siteConfig.name}`,
    robots: { index: false, follow: false },
  }
}

export default async function AdminEditPostPage({ params }: PageProps<"/admin/posts/[id]">) {
  const { id } = await params
  const post = mockAdminPosts.find((p) => p.id === id)
  if (!post) notFound()

  return <PostEditForm mode="edit" title={post.title} slug={post.slug} />
}
