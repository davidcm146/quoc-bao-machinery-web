import { z } from "zod"

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Vui lòng nhập tên đăng nhập"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
  /** Shorter session if unchecked (cleared when the browser closes). */
  remember: z.boolean().default(true),
})

export type LoginInput = z.input<typeof loginSchema>
