/*
 * Database row → entity / summary types from ./schema, for rent/buy requests (customer_requests table).
 * Converts storage details into app shapes (bigint id → string, JSONB → parsed
 * with zod), so components never see Prisma types.
 */
import type { CustomerRequest as CustomerRequestRow } from "@/generated/prisma/client"

import type { CustomerRequest } from "./schema"

export function toCustomerRequest(row: CustomerRequestRow): CustomerRequest {
  return {
    id: row.id.toString(),
    productId: row.productId ? row.productId.toString() : null,
    type: row.type as CustomerRequest["type"],
    status: row.status as CustomerRequest["status"],
    customerName: row.customerName,
    phone: row.phone,
    email: row.email,
    companyName: row.companyName,
    message: row.message,
    requestedAt: row.requestedAt,
    handledAt: row.handledAt,
    updatedAt: row.updatedAt,
  }
}
