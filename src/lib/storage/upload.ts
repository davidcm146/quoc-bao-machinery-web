import { createUploadUrlAction } from "./actions"
import { uploadRequestSchema, type UploadFolder, type UploadKind } from "./rules"
import { detectFileType, SNIFF_BYTES } from "./sniff"

/*
 * Browser side of an upload, for the Admin forms (call it from client components):
 *
 *   const result = await uploadFile(file, { folder: "products", kind: "image", onProgress })
 *   if (result.ok) images.push({ key: result.file.key, width: result.file.width,
 *                                height: result.file.height, altVi: "…" })
 *
 * Checks the file first (type, size, real content), asks the server for a
 * presigned URL, then PUTs the file straight to the bucket with progress.
 * The upload is only kept if the form is then saved with the returned key.
 */

export type UploadedFile = {
  key: string
  /** Public URL, for the preview in the form. */
  url: string
  /** Images only (null for videos or when the browser cannot read it). */
  width: number | null
  height: number | null
}

export type UploadResult = { ok: true; file: UploadedFile } | { ok: false; error: string }

export type UploadOptions = {
  folder: UploadFolder
  kind: UploadKind
  /** 0 → 1 while the file is sent. */
  onProgress?: (fraction: number) => void
  signal?: AbortSignal
}

const UPLOAD_FAILED = "Tải lên thất bại, vui lòng thử lại"
// A CORS-rejected (or otherwise network-level-blocked) request also fires `onerror`
// with no status/body the browser will expose — this is the best we can tell the
// admin apart from a plain dropped connection, so they know where to look next.
const UPLOAD_FAILED_BLOCKED =
  "Tải lên thất bại: trình duyệt bị chặn khi gửi tệp lên máy chủ lưu trữ (có thể do cấu hình CORS của bucket). Báo cho quản trị viên kỹ thuật."

async function imageSize(file: File): Promise<{ width: number | null; height: number | null }> {
  try {
    const bitmap = await createImageBitmap(file)
    const size = { width: bitmap.width, height: bitmap.height }
    bitmap.close()
    return size
  } catch {
    return { width: null, height: null }
  }
}

function putFile(
  url: string,
  file: File,
  headers: Record<string, string>,
  { onProgress, signal }: Pick<UploadOptions, "onProgress" | "signal">
): Promise<{ ok: true } | { ok: false; blocked: boolean }> {
  // XMLHttpRequest rather than fetch: only it reports upload progress (large videos).
  return new Promise((resolve) => {
    const request = new XMLHttpRequest()
    request.open("PUT", url)
    for (const [name, value] of Object.entries(headers)) request.setRequestHeader(name, value)
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total)
    }
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) return resolve({ ok: true })
      console.error("[uploadFile] bucket PUT failed", { status: request.status, url })
      resolve({ ok: false, blocked: false })
    }
    request.onerror = () => {
      // The browser hides the real cause (CORS, DNS, TLS…) from script; status 0
      // here is the one hint that this wasn't a plain HTTP error response.
      console.error("[uploadFile] bucket PUT blocked before a response (CORS?)", { url })
      resolve({ ok: false, blocked: true })
    }
    request.onabort = () => resolve({ ok: false, blocked: false })
    signal?.addEventListener("abort", () => request.abort(), { once: true })
    request.send(file)
  })
}

export async function uploadFile(file: File, options: UploadOptions): Promise<UploadResult> {
  const request = { folder: options.folder, kind: options.kind, contentType: file.type, size: file.size }

  const checked = uploadRequestSchema.safeParse(request)
  if (!checked.success) return { ok: false, error: checked.error.issues[0]?.message ?? UPLOAD_FAILED }

  const head = new Uint8Array(await file.slice(0, SNIFF_BYTES).arrayBuffer())
  if (detectFileType(head) !== file.type) {
    return { ok: false, error: "Nội dung tệp không khớp định dạng (có thể tệp đã bị đổi đuôi)" }
  }

  const size = options.kind === "image" ? await imageSize(file) : { width: null, height: null }

  const ticket = await createUploadUrlAction(request)
  if (!ticket.ok) return { ok: false, error: ticket.error }

  options.onProgress?.(0)
  const sent = await putFile(ticket.data.uploadUrl, file, ticket.data.headers, options)
  if (!sent.ok) {
    if (options.signal?.aborted) return { ok: false, error: "Đã hủy tải lên" }
    return { ok: false, error: sent.blocked ? UPLOAD_FAILED_BLOCKED : UPLOAD_FAILED }
  }

  return { ok: true, file: { key: ticket.data.key, url: ticket.data.url, ...size } }
}
