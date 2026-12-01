import { z } from "zod"

import { idSchema, timestampsSchema } from "@/types/common"

/*
 * Mirrors the `users` table (admin accounts).
 * `password_hash` is deliberately NOT part of the entity type, so it can never
 * be sent to the browser by accident; only the auth code reads it.
 */

export const userSchema = z.object({
  id: idSchema,
  username: z.string().trim().min(3).max(50),
  isActive: z.boolean(),
  lastLoginAt: z.date().nullable(),
  ...timestampsSchema.shape,
})
export type User = z.infer<typeof userSchema>

export const loginInputSchema = z.object({
  username: z.string().trim().min(1, "Vui lòng nhập tên đăng nhập"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
})
export type LoginInput = z.infer<typeof loginInputSchema>

/** Admin create/update user form. The password is hashed before it is stored. */
export const userInputSchema = z.object({
  username: userSchema.shape.username,
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự").max(128),
  isActive: z.boolean().default(true),
})
export type UserInput = z.input<typeof userInputSchema>
