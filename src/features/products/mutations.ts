import "server-only"

import { recordAuditLog } from "@/features/audit-logs/mutations"
import type { Prisma } from "@/generated/prisma/client"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { requireAdmin } from "@/lib/auth/session"
import { db } from "@/lib/db"

import { toProduct, toProductWriteData } from "./mappers"
import type { Product, ProductInputData } from "./schema"

/*
 * Writes for products (Data Access Layer).
 * - Every function checks the session itself with requireAdmin() (throws when
 *   nobody is signed in), whoever calls it: Server Actions and Route Handlers are
 *   public endpoints, so the data layer never trusts its caller. The signed-in
 *   admin is recorded in audit_logs.
 * - Input is already validated by ./schema (productInputSchema) in ./actions.
 * - The database has no unique indexes, so duplicate slugs are rejected
 *   here, inside the same transaction as the write.
 * - Callers refresh the cache (updateTag(cacheTags.products)) after success.
 */

const NOT_FOUND = "Không tìm thấy sản phẩm"

type FieldErrors = Record<string, string[]>

/** Field errors for any slug already used by another product, or null. */
async function findDuplicates(
  tx: Prisma.TransactionClient,
  data: ProductInputData,
  excludeId?: bigint
): Promise<FieldErrors | null> {
  const conflicts = await tx.product.findMany({
    where: {
      ...(excludeId !== undefined && { id: { not: excludeId } }),
      OR: [{ slugVi: data.slugVi }, ...(data.slugEn ? [{ slugEn: data.slugEn }] : [])],
    },
    select: { slugVi: true, slugEn: true },
  })

  const errors: FieldErrors = {}
  if (conflicts.some((p) => p.slugVi === data.slugVi)) errors.slugVi = ["Slug tiếng Việt đã được dùng"]
  if (data.slugEn && conflicts.some((p) => p.slugEn === data.slugEn))
    errors.slugEn = ["Slug tiếng Anh đã được dùng"]
  return Object.keys(errors).length > 0 ? errors : null
}

/** Plain-JSON snapshot for audit_logs.changes (Dates → ISO strings). */
function snapshot(product: Partial<Product>): Prisma.InputJsonObject {
  return JSON.parse(JSON.stringify(product)) as Prisma.InputJsonObject
}

/** Only the fields whose value changed, as { before, after }. */
function diff(before: Product, after: Product) {
  const changed = (Object.keys(after) as (keyof Product)[]).filter(
    (key) => key !== "updatedAt" && JSON.stringify(before[key]) !== JSON.stringify(after[key])
  )
  const pick = (product: Product) => Object.fromEntries(changed.map((key) => [key, product[key]]))
  return { changed, changes: { before: snapshot(pick(before)), after: snapshot(pick(after)) } }
}

export async function createProduct(data: ProductInputData): Promise<ActionResult<{ id: string }>> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    const duplicates = await findDuplicates(tx, data)
    if (duplicates) return fail("Dữ liệu bị trùng", duplicates)

    const row = await tx.product.create({ data: toProductWriteData(data) })
    await recordAuditLog(tx, {
      actorType: "ADMIN",
      userId: actor.id,
      entityType: "PRODUCT",
      entityId: row.id,
      action: "CREATE",
      changes: { after: snapshot(toProduct(row)) },
    })
    return ok({ id: row.id.toString() })
  })
}

export async function updateProduct(
  id: bigint,
  data: ProductInputData
): Promise<ActionResult<{ id: string }>> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)

    const duplicates = await findDuplicates(tx, data, id)
    if (duplicates) return fail("Dữ liệu bị trùng", duplicates)

    const row = await tx.product.update({ where: { id }, data: toProductWriteData(data) })
    const { changed, changes } = diff(toProduct(existing), toProduct(row))
    if (changed.length > 0) {
      await recordAuditLog(tx, {
        actorType: "ADMIN",
        userId: actor.id,
        entityType: "PRODUCT",
        entityId: id,
        action: "UPDATE",
        changes,
      })
    }
    return ok({ id: id.toString() })
  })
}

/**
 * Deletes the product. Prisma Client sets customer_requests.product_id to NULL
 * for its requests (relationMode = "prisma"), so the requests are kept.
 */
export async function deleteProduct(id: bigint): Promise<ActionResult> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)

    await tx.product.delete({ where: { id } })
    await recordAuditLog(tx, {
      actorType: "ADMIN",
      userId: actor.id,
      entityType: "PRODUCT",
      entityId: id,
      action: "DELETE",
      changes: { before: snapshot(toProduct(existing)) },
    })
    return ok()
  })
}
