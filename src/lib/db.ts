import "server-only"

import { PrismaPg } from "@prisma/adapter-pg"

import { PrismaClient, type Prisma } from "@/generated/prisma/client"
import { env } from "@/lib/env"

function createPrismaClient() {
  return new PrismaClient({
    adapter: new PrismaPg({
      connectionString: env.DATABASE_URL,
      // The adapter sends dates as UTC without an offset; a server set to another
      // timezone (e.g. Asia/Ho_Chi_Minh) would store them hours off.
      options: "-c timezone=UTC",
    }),
    log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  })
}

// Reuse one client across hot reloads in development; otherwise every reload
// opens a new connection pool and Postgres runs out of connections.
const globalForPrisma = globalThis as unknown as { prisma?: ReturnType<typeof createPrismaClient> }

export const db = globalForPrisma.prisma ?? createPrismaClient()

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db

/**
 * Makes concurrent writers of one table wait for each other until the current
 * transaction ends. Uniqueness (slugs, usernames) is checked in the app because
 * there are no unique indexes; without this lock two Admin saves at the same
 * moment could both pass the check and store the same slug.
 * Call it first inside `db.$transaction(async (tx) => …)`, before the check.
 */
export async function lockTableForWrite(tx: Prisma.TransactionClient, table: string): Promise<void> {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${table}))`
}
