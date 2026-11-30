import "server-only"

import { diffForAudit, recordAuditLog, toAuditJson, type AuditChanges } from "@/features/audit-logs/mutations"
import type { AuditAction } from "@/features/audit-logs/schema"
import type { Prisma } from "@/generated/prisma/client"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { requireAdmin, type SessionUser } from "@/lib/auth/session"
import { db, lockTableForWrite } from "@/lib/db"

import { toProduct, toProductWriteData } from "./mappers"
import type { ProductInputData } from "./schema"

/*
 * Writes for products (Data Access Layer). Every write follows the same steps:
 *
 *   1. requireAdmin()            whoever calls it: Server Actions and Route Handlers are
 *                                public endpoints, so the data layer never trusts its caller
 *   2. db.$transaction           the row and its audit_logs row are saved together or not at all
 *   3. lockTableForWrite         concurrent product writes wait their turn, so the slug
 *                                check below cannot race (there are no unique indexes)
 *   4. findSlugConflicts         reject a slug another product already uses
 *   5. write + recordChange      audit_logs: CREATE { after }, UPDATE { before, after } of
 *                                the changed fields only, DELETE { before }
 *
 * Input is already validated by productInputSchema (./actions). Callers refresh
 * the cache afterwards: updateTag(cacheTags.products) in a Server Action,
 * revalidateTag(cacheTags.products, "max") anywhere else.
 */

const NOT_FOUND = "Không tìm thấy sản phẩm"
const DUPLICATE = "Dữ liệu bị trùng"

type Tx = Prisma.TransactionClient
type FieldErrors = Record<string, string[]>

/** Field errors for each slug another product already uses, or null. */
async function findSlugConflicts(
  tx: Tx,
  slugs: Pick<ProductInputData, "slugVi" | "slugEn">,
  excludeId?: bigint
): Promise<FieldErrors | null> {
  const taken = await tx.product.findMany({
    where: {
      ...(excludeId !== undefined && { id: { not: excludeId } }),
      OR: [{ slugVi: slugs.slugVi }, ...(slugs.slugEn ? [{ slugEn: slugs.slugEn }] : [])],
    },
    select: { slugVi: true, slugEn: true },
  })

  const errors: FieldErrors = {}
  if (taken.some((p) => p.slugVi === slugs.slugVi)) errors.slugVi = ["Slug tiếng Việt đã được dùng"]
  if (slugs.slugEn && taken.some((p) => p.slugEn === slugs.slugEn))
    errors.slugEn = ["Slug tiếng Anh đã được dùng"]
  return Object.keys(errors).length > 0 ? errors : null
}

/** One audit_logs row for an Admin change to a product. */
function recordChange(
  tx: Tx,
  actor: SessionUser,
  productId: bigint,
  action: AuditAction,
  changes: AuditChanges
) {
  return recordAuditLog(tx, {
    actorType: "ADMIN",
    userId: actor.id,
    entityType: "PRODUCT",
    entityId: productId,
    action,
    changes,
  })
}

export async function createProduct(data: ProductInputData): Promise<ActionResult<{ id: string }>> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    await lockTableForWrite(tx, "products")
    const conflicts = await findSlugConflicts(tx, data)
    if (conflicts) return fail(DUPLICATE, conflicts)

    const row = await tx.product.create({ data: toProductWriteData(data) })
    await recordChange(tx, actor, row.id, "CREATE", { after: toAuditJson(toProduct(row)) })
    return ok({ id: row.id.toString() })
  })
}

/**
 * Saving the form without changing anything writes nothing: updated_at (the
 * sitemap's lastmod) stays put and no empty audit row is added.
 */
export async function updateProduct(
  id: bigint,
  data: ProductInputData
): Promise<ActionResult<{ id: string }>> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    await lockTableForWrite(tx, "products")
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)

    const before = toProduct(existing)
    const changes = diffForAudit(before, { ...before, ...data })
    if (!changes) return ok({ id: id.toString() })

    const conflicts = await findSlugConflicts(tx, data, id)
    if (conflicts) return fail(DUPLICATE, conflicts)

    await tx.product.update({ where: { id }, data: toProductWriteData(data) })
    await recordChange(tx, actor, id, "UPDATE", changes)
    return ok({ id: id.toString() })
  })
}

/**
 * Deletes the product. Its customer requests are kept: Prisma Client sets their
 * product_id to NULL (onDelete: SetNull, emulated because relationMode = "prisma").
 */
export async function deleteProduct(id: bigint): Promise<ActionResult> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)

    await tx.product.delete({ where: { id } })
    await recordChange(tx, actor, id, "DELETE", { before: toAuditJson(toProduct(existing)) })
    return ok()
  })
}
