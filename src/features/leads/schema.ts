import { z } from "zod"

import { idSchema, timestampsSchema, vnPhoneSchema } from "@/types/common"

/*
 * Customer requests from the website forms (proposal §2.8, §3.6).
 * The *FormSchema objects validate both the browser form and the server
 * handler, so the rules can never drift apart.
 */

/* ---- Form input ---------------------------------------------------- */

/** Required on every public form (design-spec §2 "Forms"); unchecked by default. */
const consentSchema = z.literal(true, { error: "Vui lòng đồng ý để chúng tôi liên hệ lại" })

export const quoteFormSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên"),
  phone: vnPhoneSchema,
  need: z.string().trim().max(1000).optional(),
  /** Auto-attached when sent from a product page. */
  productId: idSchema.optional(),
  consent: consentSchema,
})
export type QuoteFormInput = z.input<typeof quoteFormSchema>
export type QuoteFormData = z.output<typeof quoteFormSchema>

export const rentalFormSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên"),
  phone: vnPhoneSchema,
  company: z.string().trim().optional(),
  /** "Máy cần thuê" – picked from rentable products. */
  productId: idSchema.optional(),
  startDate: z.coerce.date({ error: "Vui lòng chọn ngày bắt đầu" }),
  /** Free text, e.g. "2 tháng". */
  duration: z.string().trim().min(1, "Vui lòng nhập thời gian thuê dự kiến"),
  location: z.string().trim().min(1, "Vui lòng nhập địa điểm sử dụng"),
  note: z.string().trim().max(1000).optional(),
  consent: consentSchema,
})
export type RentalFormInput = z.input<typeof rentalFormSchema>
export type RentalFormData = z.output<typeof rentalFormSchema>

export const contactTopicSchema = z.enum([
  "mua-may",
  "thue-may",
  "phu-tung-vai-loc",
  "bao-tri-sua-chua",
  "khac",
])
export type ContactTopic = z.infer<typeof contactTopicSchema>

export const CONTACT_TOPIC_LABEL: Record<ContactTopic, string> = {
  "mua-may": "Mua máy",
  "thue-may": "Thuê máy",
  "phu-tung-vai-loc": "Phụ tùng, vải lọc",
  "bao-tri-sua-chua": "Bảo trì, sửa chữa",
  khac: "Khác",
}

export const contactFormSchema = z.object({
  topic: contactTopicSchema,
  name: z.string().trim().min(2, "Vui lòng nhập họ tên"),
  phone: vnPhoneSchema,
  email: z.email("Email không hợp lệ").optional().or(z.literal("")),
  company: z.string().trim().optional(),
  message: z.string().trim().max(1000).optional(),
  consent: consentSchema,
})
export type ContactFormInput = z.input<typeof contactFormSchema>
export type ContactFormData = z.output<typeof contactFormSchema>

/* ---- Stored lead (Admin) ------------------------------------------- */

/** new = "Mới", contacting = "Đang liên hệ", done = "Đã xử lý". */
export const leadStatusSchema = z.enum(["new", "contacting", "done"])
export type LeadStatus = z.infer<typeof leadStatusSchema>

const leadBaseSchema = z.object({
  id: idSchema,
  status: leadStatusSchema,
  /** Page the form was sent from – useful for Ads/landing-page reporting. */
  sourceUrl: z.string().optional(),
  ...timestampsSchema.shape,
})

export const leadSchema = z.discriminatedUnion("type", [
  leadBaseSchema.extend({ type: z.literal("quote"), ...quoteFormSchema.shape }),
  leadBaseSchema.extend({ type: z.literal("rental"), ...rentalFormSchema.shape }),
  leadBaseSchema.extend({ type: z.literal("contact"), ...contactFormSchema.shape }),
])
export type Lead = z.infer<typeof leadSchema>
export type LeadType = Lead["type"]
