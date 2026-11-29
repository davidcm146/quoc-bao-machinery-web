"use server"

import "server-only"

import { updateTag } from "next/cache"

import { fail, failValidation, type ActionResult } from "@/lib/action-result"
import { getSessionUser, NOT_SIGNED_IN_MESSAGE } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { idSchema } from "@/types/common"

import { createProduct, deleteProduct, updateProduct } from "./mutations"
import { productInputSchema, type ProductInput } from "./schema"

/*
 * Server Actions for products, called by the Admin forms.
 * Server Actions are public HTTP endpoints, so each one validates every argument
 * before calling ./mutations, then refreshes the cached public pages with
 * updateTag (read-your-own-writes). The session check here only turns "not
 * signed in" into a form message; ./mutations enforces it again with requireAdmin().
 */

const INVALID_ID = "Sản phẩm không hợp lệ"

export async function createProductAction(input: ProductInput): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await createProduct(parsed.data)
  if (result.ok) updateTag(cacheTags.products)
  return result
}

export async function updateProductAction(
  id: string,
  input: ProductInput
): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) return fail(INVALID_ID)
  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await updateProduct(BigInt(parsedId.data), parsed.data)
  if (result.ok) updateTag(cacheTags.products)
  return result
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsedId = idSchema.safeParse(id)
  if (!parsedId.success) return fail(INVALID_ID)

  const result = await deleteProduct(BigInt(parsedId.data))
  if (result.ok) updateTag(cacheTags.products)
  return result
}
