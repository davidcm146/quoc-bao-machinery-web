"use server"

import "server-only"

import { fail, failValidation, type ActionResult } from "@/lib/action-result"
import { getSessionUser, NOT_SIGNED_IN_MESSAGE } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { refreshPublicPages } from "@/lib/refresh-public-pages"
import { idSchema } from "@/types/common"

import { createArticle, deleteArticle, updateArticle } from "./mutations"
import { articleInputSchema, type ArticleInput } from "./schema"

/*
 * Server Actions for articles, called by the Admin forms.
 * Server Actions are public HTTP endpoints, so each one validates every argument
 * before calling ./mutations, then refreshes the cached public pages with
 * refreshPublicPages (src/lib/refresh-public-pages.ts). The session check here
 * only turns "not signed in" into a form message; ./mutations enforces it again with requireAdmin().
 */

const INVALID_ID = "Bài viết không hợp lệ"

export async function createArticleAction(input: ArticleInput): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsed = articleInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await createArticle(parsed.data)
  if (result.ok) refreshPublicPages(cacheTags.articles)
  return result
}

export async function updateArticleAction(
  id: string,
  input: ArticleInput
): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) return fail(INVALID_ID)

  const parsed = articleInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await updateArticle(BigInt(parsedId.data), parsed.data)
  if (result.ok) refreshPublicPages(cacheTags.articles)
  return result
}

export async function deleteArticleAction(id: string): Promise<ActionResult> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) return fail(INVALID_ID)

  const result = await deleteArticle(BigInt(parsedId.data))
  if (result.ok) refreshPublicPages(cacheTags.articles)
  return result
}
