"use server"

import "server-only"

import { fail, failValidation, ok, type ActionResult } from "@/lib/action-result"
import { getSessionUser, NOT_SIGNED_IN_MESSAGE } from "@/lib/auth/session"

import { uploadRequestSchema, type UploadRequest } from "./rules"
import { createUploadUrl, isStorageConfigured, STORAGE_NOT_CONFIGURED, type UploadTicket } from "./server"

/*
 * Server Action the Admin forms call (through ./upload) before uploading a file.
 * It receives only a description of the file (folder, kind, type, size) and
 * returns a presigned URL; the file itself goes straight to the bucket.
 */

export async function createUploadUrlAction(input: UploadRequest): Promise<ActionResult<UploadTicket>> {
  if (!(await getSessionUser())) return fail(NOT_SIGNED_IN_MESSAGE)

  const parsed = uploadRequestSchema.safeParse(input)
  if (!parsed.success) return failValidation(parsed.error)
  if (!isStorageConfigured()) return fail(STORAGE_NOT_CONFIGURED)

  return ok(await createUploadUrl(parsed.data))
}
