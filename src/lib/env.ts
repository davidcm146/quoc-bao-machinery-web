import "server-only"

import { z } from "zod"

/**
 * Server-only environment variables, validated once at startup.
 * Only the data layer (src/lib/db.ts and each feature's queries.ts / mutations.ts) should
 * import this; NEXT_PUBLIC_* values stay where they are used.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .regex(/^postgres(ql)?:\/\//, "DATABASE_URL must be a postgresql:// connection string"),
})

const parsed = serverEnvSchema.safeParse(process.env)

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}\nSee .env.example.`
  )
}

export const env = parsed.data
