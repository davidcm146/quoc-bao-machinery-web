import { loadEnvConfig } from "@next/env"
import { defineConfig } from "prisma/config"

// Load .env / .env.local the same way Next.js does, so the CLI and the app
// read the same DATABASE_URL.
loadEnvConfig(process.cwd())

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Read directly (not with prisma's env()) so `prisma generate` also works
    // in CI/postinstall where no database is configured.
    // Migrations need a direct (non-pooled) connection: if production uses a
    // pooler (PgBouncer, Neon pooled URL…), point this at the direct URL.
    url: process.env.DATABASE_URL,
  },
})
