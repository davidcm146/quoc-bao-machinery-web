import "server-only"

import { createHmac, timingSafeEqual } from "crypto"

import { env } from "@/lib/env"

export const SESSION_COOKIE = "admin_session"
/** "Remember me" checked → 7-day cookie; unchecked → 1-day (still cleared when the browser closes, no `maxAge` set on the cookie itself). */
export const SESSION_TTL_SECONDS = { remembered: 60 * 60 * 24 * 7, short: 60 * 60 * 24 }

type SessionPayload = { userId: string; username: string; exp: number }

function sign(value: string): string {
  return createHmac("sha256", env.SESSION_SECRET).update(value).digest("base64url")
}

/** Stateless signed cookie value: `base64url(payload).signature`. No server-side session store. */
export function createSessionToken(userId: bigint, username: string, ttlSeconds: number): string {
  const payload: SessionPayload = { userId: userId.toString(), username, exp: Date.now() + ttlSeconds * 1000 }
  const json = Buffer.from(JSON.stringify(payload)).toString("base64url")
  return `${json}.${sign(json)}`
}

/** Verifies the signature and expiry; does not check the user still exists (caller's job). */
export function verifySessionToken(token: string): SessionPayload | null {
  const [json, signature] = token.split(".")
  if (!json || !signature) return null

  const expected = sign(json)
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null

  try {
    const payload = JSON.parse(Buffer.from(json, "base64url").toString("utf8")) as SessionPayload
    return payload.exp > Date.now() ? payload : null
  } catch {
    return null
  }
}
