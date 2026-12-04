import "server-only"

import { cookies } from "next/headers"
import { connection } from "next/server"
import { cache } from "react"

import { db } from "@/lib/db"

import { SESSION_COOKIE, verifySessionToken } from "./session-cookie"

/**
 * The signed-in admin, as passed to admin queries and mutations.
 * `id` stays a bigint here because it is only used server-side (audit_logs.user_id).
 */
export type SessionUser = {
  id: bigint
  username: string
}

export const NOT_SIGNED_IN_MESSAGE = "Bạn cần đăng nhập để thực hiện thao tác này"

export class UnauthorizedError extends Error {
  constructor(message = NOT_SIGNED_IN_MESSAGE) {
    super(message)
    this.name = "UnauthorizedError"
  }
}

/**
 * Current admin from the session cookie, or null. Re-checks the user still
 * exists and is active on every request (so deactivating a user revokes
 * access immediately, even though the cookie itself is stateless).
 * Wrapped in React `cache()`, so an action and the mutation it calls share one
 * lookup per request.
 */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value
  if (!token) return null

  // The expiry check reads the clock; a prefetch may already see cookies but must
  // not read the time, so this part waits for the real request.
  await connection()
  const payload = verifySessionToken(token)
  if (!payload) return null

  let userId: bigint
  try {
    userId = BigInt(payload.userId)
  } catch {
    return null
  }

  const user = await db.user.findUnique({ where: { id: userId } })
  if (!user || !user.isActive) return null

  return { id: user.id, username: user.username }
})

/** For admin pages, queries and mutations: throws when nobody is signed in. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) throw new UnauthorizedError()
  return user
}
