import "server-only"

import { requireAdmin } from "@/lib/auth/session"
import { db } from "@/lib/db"

import { toCustomerRequest } from "./mappers"
import {
  customerRequestListFilterSchema,
  type CustomerRequestList,
  type CustomerRequestListFilter,
} from "./schema"

/*
 * Reads for rent/buy requests (customer_requests table) (Data Access Layer).
 * Used by: Admin: request list filtered by status/type, request detail, badge counts.
 * Never cached — Admin must always see the latest leads.
 */

const newestFirst = { id: "desc" } as const

/** Admin leads table: filter by status/type, paginate. Joins the product name (vi) for display. */
export async function listCustomerRequests(
  filter: CustomerRequestListFilter = {}
): Promise<CustomerRequestList> {
  await requireAdmin()
  const { status, type, search, page, pageSize } = customerRequestListFilterSchema.parse(filter)

  const where = {
    ...(status && { status }),
    ...(type && { type }),
    ...(search && {
      OR: [
        { customerName: { contains: search, mode: "insensitive" as const } },
        { phone: { contains: search } },
        { companyName: { contains: search, mode: "insensitive" as const } },
      ],
    }),
  }

  const [rows, total] = await db.$transaction([
    db.customerRequest.findMany({
      where,
      orderBy: newestFirst,
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { product: { select: { nameVi: true } } },
    }),
    db.customerRequest.count({ where }),
  ])

  return {
    items: rows.map((row) => ({ ...toCustomerRequest(row), productName: row.product?.nameVi ?? null })),
    total,
    page,
    pageSize,
  }
}

/** Badge count for the sidebar/header/dashboard: requests still at status NEW. */
export async function getNewRequestCount(): Promise<number> {
  await requireAdmin()
  return db.customerRequest.count({ where: { status: "NEW" } })
}

/** Per-type request counts, for the Admin leads tabs. */
export async function getCustomerRequestTypeCounts(): Promise<Record<string, number>> {
  await requireAdmin()
  const rows = await db.customerRequest.groupBy({ by: ["type"], _count: true })
  return Object.fromEntries(rows.map((row) => [row.type, row._count]))
}

/** Requests received since `since`, optionally filtered by type and/or status (dashboard stat tiles). */
export async function getRequestCountSince(
  since: Date,
  options?: { type?: "RENT" | "BUY"; status?: "NEW" }
): Promise<number> {
  await requireAdmin()
  return db.customerRequest.count({
    where: { requestedAt: { gte: since }, ...(options?.type && { type: options.type }), ...(options?.status && { status: options.status }) },
  })
}
