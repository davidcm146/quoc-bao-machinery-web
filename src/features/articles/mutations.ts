
import "server-only"

import { recordAuditLog } from "@/features/audit-logs/mutations"
import type { Prisma } from "@/generated/prisma/client"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { requireAdmin } from "@/lib/auth/session"
import { db } from "@/lib/db"

import { toArticle, toArticleWriteData } from "./mappers"
import type { Article, ArticleInputData } from "./schema"

type ArticleMutationResult = ActionResult<{ id: string }>

/** Check duplicate slugs before writing. */
async function findDuplicates(
  tx: Prisma.TransactionClient,
  data: ArticleInputData,
  excludeId?: bigint,
): Promise<boolean> {
  const duplicate = await tx.article.findFirst({
    where: {
      ...(excludeId ? { id: { not: excludeId } } : {}),
      OR: [
        { slugVi: data.slugVi },
        ...(data.slugEn ? [{ slugEn: data.slugEn }] : []),
      ],
    },
    select: { id: true },
  })

  return duplicate !== null
}

/** Create an article. */
export async function createArticle(
  data: ArticleInputData,
): Promise<ArticleMutationResult> {
  const actor = await requireAdmin()

  try {
    return await db.$transaction(async (tx) => {
      if (await findDuplicates(tx, data)) {
        return fail("Slug bài viết đã tồn tại")
      }

      const row = await tx.article.create({
        data: toArticleWriteData(data),
      })

      const article = toArticle(row)

      await recordAuditLog(tx, {
        actorType: "ADMIN",
        userId: actor.id,
        entityType: "ARTICLE",
        entityId: row.id,
        action: "CREATE",
        changes: { 
          after: snapshot(article)
        }
      })

      return ok({ id: row.id.toString() })
    })
  } catch (error) {
    console.error("[createArticle]", error)
    return fail("Không thể tạo bài viết")
  }
}

/** Update an existing article. */
export async function updateArticle(
  id: bigint,
  data: ArticleInputData,
): Promise<ArticleMutationResult> {
  const actor = await requireAdmin()

  try {
    return await db.$transaction(async (tx) => {
      const existing = await tx.article.findUnique({
        where: { id },
      })

      if (!existing) return fail("Không tìm thấy bài viết")

      if (await findDuplicates(tx, data, id)) {
        return fail("Slug bài viết đã tồn tại")
      }

      const before = toArticle(existing)

      const row = await tx.article.update({
        where: { id },
        data: toArticleWriteData(data),
      })

      const after = toArticle(row)

      await recordAuditLog(tx, {
        userId: actor.id,
        actorType: "ADMIN",
        entityType: "ARTICLE",
        entityId: id,
        action: "UPDATE",
        changes: {
          before: snapshot(before),
          after: snapshot(after),
        },
      })

      return ok({ id: row.id.toString() })
    })
  } catch (error) {
    console.error("[updateArticle]", error)
    return fail("Không thể cập nhật bài viết")
  }
}

/** Delete an article. */
export async function deleteArticle(id: bigint): Promise<ActionResult> {
  const actor = await requireAdmin()

  try {
    return await db.$transaction(async (tx) => {
      const existing = await tx.article.findUnique({
        where: { id },
      })

      if (!existing) return fail("Không tìm thấy bài viết")

      const before = toArticle(existing)

      await tx.article.delete({
        where: { id },
      })

      await recordAuditLog(tx,{
        actorType: "ADMIN",
        userId: actor.id,
        entityType: "ARTICLE",
        entityId: id,
        action: "DELETE",
        changes: {
          before: snapshot(toArticle(existing)),
        },
      })

      return ok()
    })
  } catch (error) {
    console.error("[deleteArticle]", error)
    return fail("Không thể xóa bài viết")
  }
}

function snapshot(data: Partial<Article>): Prisma.InputJsonObject {
  return JSON.parse(JSON.stringify(data)) as Prisma.InputJsonObject
}