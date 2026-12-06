"use server"

import "server-only"

import { fail, failValidation, ok, type ActionResult } from "@/lib/action-result"
import { getSessionUser, NOT_SIGNED_IN_MESSAGE } from "@/lib/auth/session"
import { cacheTags } from "@/lib/cache-tags"
import { refreshPublicPages } from "@/lib/refresh-public-pages"
import { parseId } from "@/types/common"

import { getProductCategoryByCode } from "./categories"
import { createProduct, deleteProduct, setProductPublished, updateProduct } from "./mutations"
import { listProducts } from "./queries"
import { productInputSchema, type ProductInput } from "./schema"

/*
 * Server Actions for products, called by the Admin forms.
 * Server Actions are public HTTP endpoints, so each one validates every argument
 * before calling ./mutations, then refreshes the cached public pages with
 * refreshPublicPages (src/lib/refresh-public-pages.ts). The session check here
 * only turns "not signed in" into a form message; ./mutations enforces it again with requireAdmin().
 */

const INVALID_ID = "Sản phẩm không hợp lệ"

export async function createProductAction(input: ProductInput): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await createProduct(parsed.data)
  if (result.ok) refreshPublicPages(cacheTags.products)
  return result
}

export async function updateProductAction(
  id: string,
  input: ProductInput
): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const productId = parseId(id)
  if (productId === null) return fail(INVALID_ID)
  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)

  const result = await updateProduct(productId, parsed.data)
  if (result.ok) refreshPublicPages(cacheTags.products)
  return result
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const productId = parseId(id)
  if (productId === null) return fail(INVALID_ID)

  const result = await deleteProduct(productId)
  if (result.ok) refreshPublicPages(cacheTags.products)
  return result
}

/** Admin products list: the "Hiện / Ẩn" toggle next to Edit. */
export async function setProductPublishedAction(
  id: string,
  published: boolean
): Promise<ActionResult<{ id: string }>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const productId = parseId(id)
  if (productId === null) return fail(INVALID_ID)

  const result = await setProductPublished(productId, published)
  if (result.ok) refreshPublicPages(cacheTags.products)
  return result
}

export type ProductSearchResult = { id: string; slug: string; categorySlug: string; name: string }

/** Product picker for the article content editor's "Sản phẩm" embed button. */
export async function searchProductsAction(search: string): Promise<ActionResult<ProductSearchResult[]>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)
  if (!search.trim()) return ok([])

  const { items } = await listProducts({ search, published: true, pageSize: 8 })
  const results = items.flatMap((item) => {
    const category = getProductCategoryByCode(item.category)
    return category ? [{ id: item.id, slug: item.slugVi, categorySlug: category.slug.vi, name: item.nameVi }] : []
  })
  return ok(results)
}
