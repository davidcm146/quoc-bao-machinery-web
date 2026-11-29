import { connection } from "next/server"

import { db } from "@/lib/db"

/**
 * GET /api/health – liveness + database check for the host / uptime monitor.
 * Returns 200 when the app can reach Postgres, 503 otherwise.
 */
export async function GET() {
  await connection() // always run at request time, never prerender at build

  try {
    await db.$queryRaw`SELECT 1`
    return Response.json({ status: "ok" })
  } catch {
    return Response.json({ status: "error", database: "unreachable" }, { status: 503 })
  }
}
