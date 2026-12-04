import "server-only"

import { diffForAudit, recordAuditLog, toAuditJson, type AuditChanges } from "@/features/audit-logs/mutations"
import type { AuditAction } from "@/features/audit-logs/schema"
import type { Prisma } from "@/generated/prisma/client"
import { fail, ok, type ActionResult } from "@/lib/action-result"
import { requireAdmin, type SessionUser } from "@/lib/auth/session"
import { db, lockTableForWrite } from "@/lib/db"
import { fileKeys, parseImages, parseVideos } from "@/lib/media"
import {
  deleteFilesLater,
  findInvalidUploads,
  isStorageConfigured,
  STORAGE_NOT_CONFIGURED,
} from "@/lib/storage/server"

import { toProduct, toProductWriteData } from "./mappers"
import type { ProductInputData } from "./schema"

/*
 * Writes for products (Data Access Layer). Every write follows the same steps:
 *
 *   1. requireAdmin()            whoever calls it: Server Actions and Route Handlers are
 *                                public endpoints, so the data layer never trusts its caller
 *   2. checkNewFiles             images/videos added by this save must really be uploaded
 *                                (and be what their key claims); done before the transaction
 *                                because it calls object storage
 *   3. db.$transaction           the row and its audit_logs row are saved together or not at all
 *   4. lockTableForWrite         concurrent product writes wait their turn, so the slug
 *                                check below cannot race (there are no unique indexes)
 *   5. findSlugConflicts         reject a slug another product already uses
 *   6. write + recordChange      audit_logs: CREATE { after }, UPDATE { before, after } of
 *                                the changed fields only, DELETE { before }
 *   7. deleteFilesLater          files the product no longer uses are deleted from storage
 *                                after the response (only once the transaction committed)
 *
 * Input is already validated by productInputSchema (./actions). Callers refresh
 * the cache afterwards: refreshPublicPages(cacheTags.products) in a Server Action;
 * anywhere else revalidateTag(cacheTags.products, "max") plus
 * revalidatePath("/[locale]", "layout") (see src/lib/refresh-public-pages.ts).
 */

const NOT_FOUND = "Không tìm thấy sản phẩm"
const DUPLICATE = "Dữ liệu bị trùng"
const INVALID_FILES = "Tệp đính kèm không hợp lệ"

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

type ProductMedia = Pick<ProductInputData, "images" | "videos">

/** Files in `before` that `after` no longer uses. */
function removedFiles(before: ProductMedia, after: ProductMedia): string[] {
  const kept = new Set(fileKeys(after))
  return fileKeys(before).filter((key) => !kept.has(key))
}

/**
 * Field errors when an image/video added by this save was never uploaded, belongs
 * to another folder or is not the type its key claims; null when all are fine.
 * Files the product already had were checked when they were added.
 */
async function checkNewFiles(data: ProductMedia, current?: ProductMedia): Promise<FieldErrors | null> {
  const known = new Set(current ? fileKeys(current) : [])
  const isNew = (key: string) => !known.has(key)
  const newImages = fileKeys({ images: data.images }).filter(isNew)
  const newVideos = fileKeys({ videos: data.videos }).filter(isNew)
  if (newImages.length === 0 && newVideos.length === 0) return null

  if (!isStorageConfigured()) {
    return { [newImages.length > 0 ? "images" : "videos"]: [STORAGE_NOT_CONFIGURED] }
  }

  const invalid = new Set(await findInvalidUploads([...newImages, ...newVideos], "products"))
  const errors: FieldErrors = {}
  if (newImages.some((key) => invalid.has(key)))
    errors.images = ["Có ảnh chưa tải lên xong hoặc sai định dạng, hãy tải lại"]
  if (newVideos.some((key) => invalid.has(key)))
    errors.videos = ["Có video chưa tải lên xong hoặc sai định dạng, hãy tải lại"]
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

  const fileErrors = await checkNewFiles(data)
  if (fileErrors) return fail(INVALID_FILES, fileErrors)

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

  const current = await db.product.findUnique({ where: { id }, select: { images: true, videos: true } })
  if (!current) return fail(NOT_FOUND)
  const fileErrors = await checkNewFiles(data, {
    images: parseImages(current.images),
    videos: parseVideos(current.videos),
  })
  if (fileErrors) return fail(INVALID_FILES, fileErrors)

  let unusedFiles: string[] = []
  const result = await db.$transaction(async (tx) => {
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
    unusedFiles = removedFiles(before, data)
    return ok({ id: id.toString() })
  })

  if (result.ok) deleteFilesLater(unusedFiles)
  return result
}

/**
 * Shows or hides a product on the whole public site. Separate from
 * `updateProduct` (the edit form never sends `published`) so saving the form
 * can never silently undo a hide.
 */
export async function setProductPublished(id: bigint, published: boolean): Promise<ActionResult<{ id: string }>> {
  const actor = await requireAdmin()

  return db.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)
    if (existing.published === published) return ok({ id: id.toString() })

    await tx.product.update({ where: { id }, data: { published } })
    await recordChange(tx, actor, id, "UPDATE", {
      before: { published: existing.published },
      after: { published },
    })
    return ok({ id: id.toString() })
  })
}

/**
 * Deletes the product and, after the response, its images and video files.
 * Its customer requests are kept: Prisma Client sets their product_id to NULL
 * (onDelete: SetNull, emulated because relationMode = "prisma").
 */
export async function deleteProduct(id: bigint): Promise<ActionResult> {
  const actor = await requireAdmin()

  let unusedFiles: string[] = []
  const result = await db.$transaction(async (tx) => {
    const existing = await tx.product.findUnique({ where: { id } })
    if (!existing) return fail(NOT_FOUND)

    const before = toProduct(existing)
    await tx.product.delete({ where: { id } })
    await recordChange(tx, actor, id, "DELETE", { before: toAuditJson(before) })
    unusedFiles = fileKeys(before)
    return ok()
  })

  if (result.ok) deleteFilesLater(unusedFiles)
  return result
}
