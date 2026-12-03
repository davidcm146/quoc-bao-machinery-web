import "server-only"

import { fail, ok, type ActionResult } from "@/lib/action-result"
import { requireAdmin } from "@/lib/auth/session"
import { db } from "@/lib/db"

import type { CustomerRequestFormData, CustomerRequestStatus } from "./schema"

/*
 * Writes for rent/buy requests (customer_requests table) (Data Access Layer).
 * Used by: Website forms: save a request (+ email notification); Admin: change status, set handled_at.
 * - Check authorization here (not only in the action) before touching the database
 * - Receive data already validated by ./schema
 */

const NOT_FOUND = "Không tìm thấy yêu cầu"

/** Public form submit (Liên hệ / Báo giá / Thuê máy) — no auth: this is the public write path. */
export async function createCustomerRequest(
  data: CustomerRequestFormData
): Promise<ActionResult<{ id: string }>> {
  const row = await db.customerRequest.create({
    data: {
      type: data.type,
      customerName: data.customerName,
      phone: data.phone,
      email: data.email || null,
      companyName: data.companyName || null,
      message: data.message || null,
      productId: data.productId ? BigInt(data.productId) : null,
    },
  })
  // TODO(email): notify SiteSettings.notificationEmails once that setting exists.
  return ok({ id: row.id.toString() })
}

/** Admin: change status. Sets `handledAt` the first time it leaves NEW, keeps it after that. */
export async function updateCustomerRequestStatus(
  id: bigint,
  status: CustomerRequestStatus
): Promise<ActionResult> {
  await requireAdmin()

  const existing = await db.customerRequest.findUnique({ where: { id } })
  if (!existing) return fail(NOT_FOUND)

  await db.customerRequest.update({
    where: { id },
    data: { status, handledAt: status === "NEW" ? null : (existing.handledAt ?? new Date()) },
  })
  return ok()
}
