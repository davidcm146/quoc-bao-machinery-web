import "server-only"

import { cache } from "react"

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
 * Current admin from the session, or null.
 * Wrapped in React `cache()`, so an action and the mutation it calls share one
 * lookup per request.
 * TODO(auth): read the session cookie and load the active user from `users`.
 * Until then it always returns null, so every admin action is refused (safe default).
 */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  return null
})

/** For admin pages, queries and mutations: throws when nobody is signed in. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) throw new UnauthorizedError()
  return user
}
