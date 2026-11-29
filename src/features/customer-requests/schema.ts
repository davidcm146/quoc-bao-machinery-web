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
  email: z.email("Email không hợp lệ").max(255).optional(),
  companyName: z.string().trim().max(200).optional(),
  message: z.string().trim().max(1000).optional(),
  /** Auto-attached when sent from a product page. */
  productId: idSchema.optional(),
})
export type CustomerRequestFormInput = z.input<typeof customerRequestFormSchema>
export type CustomerRequestFormData = z.output<typeof customerRequestFormSchema>

/** Admin: change status; the server sets `handledAt`. */
export const customerRequestStatusInputSchema = z.object({
  id: idSchema,
  status: customerRequestStatusSchema,
})
export type CustomerRequestStatusInput = z.infer<typeof customerRequestStatusInputSchema>
