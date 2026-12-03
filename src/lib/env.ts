import "server-only"

import { z } from "zod"

/**
 * Server-only environment variables, validated once at startup.
 * Only server code (src/lib/db.ts, src/lib/storage, each feature's queries.ts / mutations.ts)
 * should import this; NEXT_PUBLIC_* values stay where they are used.
 */
/** Optional variable: an empty value (`KEY=`) counts as unset. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional())

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .regex(/^postgres(ql)?:\/\//, "DATABASE_URL must be a postgresql:// connection string"),

  // Cloudflare R2 bucket for uploads (src/lib/storage).
  // Optional so the site runs without it; uploads are refused until all four are set.
  R2_ACCOUNT_ID: optional(z.string().regex(/^[0-9a-f]{32}$/, "R2_ACCOUNT_ID is the 32-character account ID")),
  R2_BUCKET: optional(z.string()),
  R2_ACCESS_KEY_ID: optional(z.string()),
  R2_SECRET_ACCESS_KEY: optional(z.string()),

  // Shared secret for scheduled jobs (/api/cron/*). Jobs are refused while it is unset.
  CRON_SECRET: optional(z.string().min(32, "CRON_SECRET must be at least 32 characters")),

  /** Signs the Admin session cookie (src/lib/auth/session-cookie.ts). Generate with `openssl rand -hex 32`. */
  SESSION_SECRET: z.string().min(32, "SESSION_SECRET must be at least 32 characters"),
})

const parsed = serverEnvSchema.safeParse(process.env)

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}\nSee .env.example.`
  )
}

export const env = parsed.data
