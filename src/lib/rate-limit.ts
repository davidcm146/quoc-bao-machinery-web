import "server-only"

import { headers } from "next/headers"

/*
 * Simple in-process rate limiter for public Server Actions (login, contact/
 * rental/quote forms) that have no other abuse protection. Per-process,
 * in-memory, fixed window — resets on deploy/restart and isn't shared across
 * instances, but it's a real improvement over nothing for this traffic scale.
 * Swap for a shared store (Redis, Upstash…) if the site ever runs multi-instance.
 */

type Bucket = { count: number; resetAt: number }

const buckets = new Map<string, Bucket>()

// Buckets evict lazily on read; this caps worst-case memory if that never happens.
const MAX_BUCKETS = 10_000

/** True when the call is allowed; false when `key` has hit `limit` within `windowMs`. */
export function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  const bucket = buckets.get(key)

  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) buckets.clear()
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (bucket.count >= limit) return false
  bucket.count += 1
  return true
}

/** Best-effort client IP from proxy headers; falls back to a constant so unknown clients still share one bucket. */
export async function getClientIp(): Promise<string> {
  const store = await headers()
  const forwardedFor = store.get("x-forwarded-for")
  if (forwardedFor) return forwardedFor.split(",")[0]!.trim()
  return store.get("x-real-ip") ?? "unknown"
}
