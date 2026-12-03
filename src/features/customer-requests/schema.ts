import { z } from "zod"

import { idSchema, vnPhoneSchema } from "@/types/common"

/* Mirrors the `customer_requests` table: rent/buy requests sent from the website forms. */

export const customerRequestTypeSchema = z.enum(["RENT", "BUY"])
export type CustomerRequestType = z.infer<typeof customerRequestTypeSchema>

/** NEW = "Mới", CONTACTED = "Đã liên hệ", COMPLETED = "Hoàn tất", CANCELLED = "Đã hủy". */
export const customerRequestStatusSchema = z.enum(["NEW", "CONTACTED", "COMPLETED", "CANCELLED"])
export type CustomerRequestStatus = z.infer<typeof customerRequestStatusSchema>

export const customerRequestSchema = z.object({
  id: idSchema,
  productId: idSchema.nullable(),
  type: customerRequestTypeSchema,
  status: customerRequestStatusSchema,
  customerName: z.string().trim().min(1).max(100),
  phone: z.string().max(20),
  email: z.email().max(255).nullable(),
  companyName: z.string().trim().max(200).nullable(),
  message: z.string().nullable(),
  /** "Thời gian yêu cầu" */
  requestedAt: z.date(),
  /** "Thời gian admin xử lý" */
  handledAt: z.date().nullable(),
  updatedAt: z.date(),
})
export type CustomerRequest = z.infer<typeof customerRequestSchema>

/**
 * Public form (quote / rental). Validates both the browser form and the server
 * action, so the rules can never drift apart.
 */
export const customerRequestFormSchema = z.object({
  type: customerRequestTypeSchema.default("BUY"),
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên").max(100),
  phone: vnPhoneSchema,
  // An empty text input registers as `""`, not `undefined`; without the
  // `z.literal("")` branch, a blank (optional) field fails its own validator.
  email: z
    .union([z.literal(""), z.email("Email không hợp lệ").max(255)])
    .optional()
    .transform((value) => value || undefined),
  companyName: z.string().trim().max(200).optional(),
  // 1200, not 1000: some forms (rental) prepend a details line (date/duration/
  // location) to whatever the visitor typed, so the raw textarea needs headroom.
  message: z.string().trim().max(1200, "Nội dung quá dài, vui lòng rút gọn").optional(),
  /** Auto-attached when sent from a product page, or picked from a <select> that
   * also offers "chưa rõ" as `""`. */
  productId: z
    .union([z.literal(""), idSchema])
    .optional()
    .transform((value) => value || undefined),
})
export type CustomerRequestFormInput = z.input<typeof customerRequestFormSchema>
export type CustomerRequestFormData = z.output<typeof customerRequestFormSchema>

/** Admin: change status; the server sets `handledAt`. */
export const customerRequestStatusInputSchema = z.object({
  id: idSchema,
  status: customerRequestStatusSchema,
})
export type CustomerRequestStatusInput = z.infer<typeof customerRequestStatusInputSchema>

/** Admin list filters. */
export const customerRequestListFilterSchema = z.object({
  status: customerRequestStatusSchema.optional(),
  type: customerRequestTypeSchema.optional(),
  /** Matches name, phone or company, case-insensitive. */
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})
export type CustomerRequestListFilter = z.input<typeof customerRequestListFilterSchema>

/** One row of the Admin leads table, with the product name resolved (vi) for display. */
export type CustomerRequestListItem = CustomerRequest & {
  productName: string | null
}

export type CustomerRequestList = {
  items: CustomerRequestListItem[]
  total: number
  page: number
  pageSize: number
}
