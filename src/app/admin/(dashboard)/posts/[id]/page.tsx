import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { PostEditForm } from "@/components/admin/post-edit-form"
import { getArticleById } from "@/features/articles/queries"
import { siteConfig } from "@/config/site"

/** `id` comes from the database and isn't enumerable at build time; this is an
 * authenticated Admin page with no static shell, so it blocks instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export async function generateMetadata({
  params,
}: PageProps<"/admin/posts/[id]">): Promise<Metadata> {
  const { id } = await params
  const article = await getArticleById(id)
  return {
    title: `${article?.titleVi ?? "Sửa tin"} – Quản trị ${siteConfig.name}`,
    robots: { index: false, follow: false },
  }
}

export default async function AdminEditPostPage({ params }: PageProps<"/admin/posts/[id]">) {
  const { id } = await params
  const article = await getArticleById(id)
  if (!article) notFound()

  return <PostEditForm mode="edit" article={article} />
}
