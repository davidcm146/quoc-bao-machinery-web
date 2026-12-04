import "server-only"

import { randomUUID } from "node:crypto"

import {
  DeleteObjectsCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { after } from "next/server"

import { requireAdmin } from "@/lib/auth/session"
import { env } from "@/lib/env"

import { extensionFor, folderOf, mediaUrl, typeOfKey, type UploadFolder, type UploadRequest } from "./rules"
import { detectFileType, SNIFF_BYTES } from "./sniff"

/*
 * Object storage: a Cloudflare R2 bucket, used through its S3 API. Server only: holds
 * the secret key.
 *
 * Upload flow (the file never passes through this server):
 *   1. Browser → createUploadUrlAction({ folder, kind, contentType, size })
 *   2. Server checks the admin and ./rules, picks the key, signs a PUT URL locally
 *      (no network call): valid 5 minutes, for exactly this key, type and size
 *   3. Browser PUTs the file straight to the bucket; any change → 403
 *   4. The product/article form is saved with the key; the mutation calls
 *      findInvalidUploads() to confirm each new file exists and really is that type
 *   5. Files removed from a product/article are deleted after the response
 *      (deleteFilesLater); uploads never saved are removed by the cleanup job
 */

const UPLOAD_URL_TTL_SECONDS = 5 * 60

export const STORAGE_NOT_CONFIGURED =
  "Chưa cấu hình Cloudflare R2 (R2_* và NEXT_PUBLIC_MEDIA_URL), không thể tải lên"

type Storage = { client: S3Client; bucket: string }

let storage: Storage | null | undefined

function getStorage(): Storage | null {
  if (storage !== undefined) return storage

  const { R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = env
  // Without the public URL an upload would succeed but never display (mediaUrl
  // would point at this site), so it counts as part of the configuration.
  const hasPublicUrl = Boolean(process.env.NEXT_PUBLIC_MEDIA_URL)
  storage =
    R2_ACCOUNT_ID && R2_BUCKET && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY && hasPublicUrl
      ? {
          bucket: R2_BUCKET,
          client: new S3Client({
            // R2 speaks the S3 API at this endpoint; its region is always "auto".
            endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
            region: "auto",
            credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
            // Otherwise the SDK adds checksum parameters to presigned URLs that a
            // browser upload cannot satisfy.
            requestChecksumCalculation: "WHEN_REQUIRED",
            responseChecksumValidation: "WHEN_REQUIRED",
          }),
        }
      : null
  if (!storage && (R2_ACCOUNT_ID || R2_BUCKET || R2_ACCESS_KEY_ID || R2_SECRET_ACCESS_KEY)) {
    const missing = Object.entries({
      R2_ACCOUNT_ID,
      R2_BUCKET,
      R2_ACCESS_KEY_ID,
      R2_SECRET_ACCESS_KEY,
      NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
    })
      .filter(([, value]) => !value)
      .map(([name]) => name)
    console.error(`[storage] uploads disabled, missing: ${missing.join(", ")} (see .env.example)`)
  }
  return storage
}

export function isStorageConfigured(): boolean {
  return getStorage() !== null
}

function requireStorage(): Storage {
  const configured = getStorage()
  if (!configured) throw new Error(STORAGE_NOT_CONFIGURED)
  return configured
}

/* ---- Upload ----------------------------------------------------------- */

export type UploadTicket = {
  /** Save this in the product/article (images[].key, videos[].key). */
  key: string
  /** Public URL, for previewing the file in the form. */
  url: string
  /** PUT the file here, with `headers`, before `expiresAt`. */
  uploadUrl: string
  headers: Record<string, string>
  expiresAt: string
}

/**
 * Presigned PUT URL for one file (signed-in admin only, checked here too).
 * `request` must already be validated with uploadRequestSchema.
 */
export async function createUploadUrl(request: UploadRequest): Promise<UploadTicket> {
  await requireAdmin()
  const { client, bucket } = requireStorage()
  const extension = extensionFor(request.kind, request.contentType)
  if (!extension) throw new Error(`Unsupported content type: ${request.contentType}`)

  const now = new Date()
  const month = String(now.getUTCMonth() + 1).padStart(2, "0")
  const key = `${request.folder}/${now.getUTCFullYear()}/${month}/${randomUUID()}.${extension}`

  const uploadUrl = await getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: request.contentType,
      ContentLength: request.size,
    }),
    {
      expiresIn: UPLOAD_URL_TTL_SECONDS,
      // Signed, so the browser must send exactly this type and size.
      signableHeaders: new Set(["content-type", "content-length"]),
    }
  )

  return {
    key,
    url: mediaUrl(key),
    uploadUrl,
    headers: { "Content-Type": request.contentType },
    expiresAt: new Date(now.getTime() + UPLOAD_URL_TTL_SECONDS * 1000).toISOString(),
  }
}

/* ---- Checking uploads before saving them -------------------------------- */

function isNotFound(error: unknown): boolean {
  const status = (error as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode
  return status === 404 || (error as { name?: string })?.name === "NoSuchKey"
}

/** True when the file exists in `folder` and its first bytes match the type its key claims. */
async function isValidUpload(
  { client, bucket }: Storage,
  key: string,
  folder: UploadFolder
): Promise<boolean> {
  const expected = typeOfKey(key)
  if (!expected || folderOf(key) !== folder) return false

  try {
    const response = await client.send(
      new GetObjectCommand({ Bucket: bucket, Key: key, Range: `bytes=0-${SNIFF_BYTES - 1}` })
    )
    const bytes = await response.Body?.transformToByteArray()
    return bytes !== undefined && detectFileType(bytes) === expected.contentType
  } catch (error) {
    if (isNotFound(error)) return false
    throw error
  }
}

/**
 * Keys among `keys` that were not uploaded, belong to another folder, or whose
 * content is not the type the key claims (e.g. a renamed .exe). Empty = all good.
 * Only pass keys that are new to the record: files already saved were checked then.
 */
export async function findInvalidUploads(keys: string[], folder: UploadFolder): Promise<string[]> {
  if (keys.length === 0) return []
  const configured = requireStorage()
  const results = await Promise.all(keys.map((key) => isValidUpload(configured, key, folder)))
  return keys.filter((_, index) => !results[index])
}

/* ---- Deleting ------------------------------------------------------------ */

export async function deleteFiles(keys: string[]): Promise<void> {
  if (keys.length === 0) return
  const { client, bucket } = requireStorage()

  for (let start = 0; start < keys.length; start += 1000) {
    const batch = keys.slice(start, start + 1000)
    const result = await client.send(
      new DeleteObjectsCommand({
        Bucket: bucket,
        Delete: { Objects: batch.map((Key) => ({ Key })), Quiet: true },
      })
    )
    if (result.Errors?.length) {
      throw new Error(`Could not delete ${result.Errors.length} file(s): ${result.Errors[0]?.Message ?? ""}`)
    }
  }
}

/**
 * Deletes files once the response has been sent, so saving a form never waits
 * on storage. A failure is only logged: the cleanup job removes the files later,
 * since nothing references them any more.
 */
export function deleteFilesLater(keys: string[]): void {
  if (keys.length === 0 || !isStorageConfigured()) return
  after(async () => {
    try {
      await deleteFiles(keys)
    } catch (error) {
      console.error("[storage] deleting removed files failed; the cleanup job will retry", error)
    }
  })
}

/* ---- Listing (cleanup job) ------------------------------------------------ */

export async function* listFiles(prefix: string): AsyncGenerator<{ key: string; lastModified: Date }> {
  const { client, bucket } = requireStorage()
  let continuationToken: string | undefined

  do {
    const page = await client.send(
      new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken: continuationToken })
    )
    for (const item of page.Contents ?? []) {
      if (item.Key && item.LastModified) yield { key: item.Key, lastModified: item.LastModified }
    }
    continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined
  } while (continuationToken)
}
