"use server"

import "server-only"

import { cookies } from "next/headers"

import { fail, ok, type ActionResult } from "@/lib/action-result"
import { verifyPassword } from "@/lib/auth/password"
import { createSessionToken, SESSION_COOKIE, SESSION_TTL_SECONDS } from "@/lib/auth/session-cookie"
import { db } from "@/lib/db"
import { checkRateLimit, getClientIp } from "@/lib/rate-limit"

import { loginSchema, type LoginInput } from "./schema"

/*
 * Admin login/logout. Stateless signed cookie (src/lib/auth/session-cookie.ts),
 * no server-side session table — getSessionUser() re-checks the user row on
 * every request, so deactivating a user revokes access without a DB write here.
 */

const INVALID_CREDENTIALS = "Sai tên đăng nhập hoặc mật khẩu"
const TOO_MANY_ATTEMPTS = "Quá nhiều lần đăng nhập sai, vui lòng thử lại sau ít phút"

export async function loginAction(input: LoginInput): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input)
  if (!parsed.success) return fail(INVALID_CREDENTIALS)

  // Keyed by IP, not username: a per-username limit would let an attacker lock out a real admin.
  const ip = await getClientIp()
  if (!checkRateLimit(`login:${ip}`, 10, 5 * 60 * 1000)) return fail(TOO_MANY_ATTEMPTS)

  const user = await db.user.findFirst({ where: { username: parsed.data.username } })
  if (!user || !user.isActive) return fail(INVALID_CREDENTIALS)

  const valid = await verifyPassword(parsed.data.password, user.passwordHash)
  if (!valid) return fail(INVALID_CREDENTIALS)

  const ttlSeconds = parsed.data.remember ? SESSION_TTL_SECONDS.remembered : SESSION_TTL_SECONDS.short
  const token = createSessionToken(user.id, user.username, ttlSeconds)
  const store = await cookies()
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // Omitted when "remember me" is unchecked: a session cookie, cleared on browser close.
    ...(parsed.data.remember && { maxAge: ttlSeconds }),
  })

  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } })

  return ok()
}

export async function logoutAction(): Promise<ActionResult> {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
  return ok()
}
