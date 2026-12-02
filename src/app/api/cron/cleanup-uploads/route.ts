import { createHash, timingSafeEqual } from "node:crypto"

import { env } from "@/lib/env"
import { deleteUnusedUploads } from "@/lib/storage/cleanup"
import { isStorageConfigured } from "@/lib/storage/server"

/**
 * POST /api/cron/cleanup-uploads: deletes uploads no product or article uses.
 * Called daily by deploy/cleanup-uploads.sh from inside the server (the public
 * HTTPS site blocks /api/cron/*). Requires `Authorization: Bearer <CRON_SECRET>`.
 * `?dryRun=1` lists what would be deleted; `?force=1` skips the "more than half" guard.
 */
export async function POST(request: Request) {
  if (!isAuthorized(request.headers.get("authorization"))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isStorageConfigured()) {
    return Response.json({ error: "Storage is not configured" }, { status: 503 })
  }

  const params = new URL(request.url).searchParams
  const report = await deleteUnusedUploads({
    dryRun: params.get("dryRun") === "1",
    force: params.get("force") === "1",
  })
  return Response.json(report)
}

/** Constant-time comparison, so the secret cannot be guessed from response times. */
function isAuthorized(header: string | null): boolean {
  if (!env.CRON_SECRET || !header) return false
  const digest = (value: string) => createHash("sha256").update(value).digest()
  return timingSafeEqual(digest(header), digest(`Bearer ${env.CRON_SECRET}`))
}
