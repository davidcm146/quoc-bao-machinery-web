"use server"

import "server-only"

import { updateTag } from "next/cache"

import { fail, failValidation, type ActionResult } from "@/lib/action-result"
import { getSessionUser, NOT_SIGNED_IN_MESSAGE } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"
import { idSchema } from "@/types/common"

import { createCustomerRequest, updateCustomerRequestStatus } from "./mutations"
import {
  customerRequestFormSchema,
  customerRequestStatusSchema,
  type CustomerRequestFormInput,
} from "./schema"

/*
 * Server Actions for rent/buy requests (customer_requests table): thin wrappers called by forms.
 * - Validate input with ./schema (safeParse → failValidation)
 * - Call ./mutations, then updateTag(cacheTags.…) for every read it affects
 * - Return ActionResult from @/lib/action-result
 */

const INVALID_REQUEST = "Yêu cầu không hợp lệ"
const INVALID_STATUS = "Trạng thái không hợp lệ"
const TOO_MANY_REQUESTS = "Bạn đã gửi quá nhiều yêu cầu, vui lòng thử lại sau ít phút"

/** Public: Liên hệ / Báo giá nhanh / Thuê máy forms all submit through this one action. */
export async function submitCustomerRequestAction(
  input: CustomerRequestFormInput
): Promise<ActionResult<{ id: string }>> {
  const parsed = customerRequestFormSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const ip = await getClientIp()
  if (!checkRateLimit(`customer-request:${ip}`, 5, 10 * 60 * 1000)) return fail(TOO_MANY_REQUESTS)

  const result = await createCustomerRequest(parsed.data)
  if (result.ok) updateTag(cacheTags.customerRequests)
  return result
}

export async function updateCustomerRequestStatusAction(id: string, status: string): Promise<ActionResult> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) return fail(INVALID_REQUEST)
  const parsedStatus = customerRequestStatusSchema.safeParse(status)
  if (!parsedStatus.success) return fail(INVALID_STATUS)

  const result = await updateCustomerRequestStatus(BigInt(parsedId.data), parsedStatus.data)
  if (result.ok) updateTag(cacheTags.customerRequests)
  return result
}
