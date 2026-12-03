/**
 * One-off bootstrap: creates the first Admin user directly in the database.
 * Run with: pnpm tsx scripts/create-admin-user.ts <username> <password>
 *
 * Does its own password hashing (duplicated from src/lib/auth/password.ts)
 * instead of importing that file, because it has `import "server-only"`,
 * which throws when loaded outside Next.js's server bundler (plain Node/tsx
 * always gets the throwing branch — see node_modules/server-only/index.js).
 */
import { loadEnvConfig } from "@next/env"

loadEnvConfig(process.cwd())

import { randomBytes, scrypt } from "crypto"
import { promisify } from "util"

import { PrismaPg } from "@prisma/adapter-pg"

import { PrismaClient } from "../src/generated/prisma/client"

const scryptAsync = promisify(scrypt)
const KEY_LENGTH = 64

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex")
  const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer
  return `${salt}:${derivedKey.toString("hex")}`
}

async function main() {
  const [username, password] = process.argv.slice(2)
  if (!username || !password) {
    console.error("Usage: pnpm tsx scripts/create-admin-user.ts <username> <password>")
    process.exit(1)
  }
  if (password.length < 8) {
    console.error("Password must be at least 8 characters.")
    process.exit(1)
  }

  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set (check .env.local).")
    process.exit(1)
  }

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })

  try {
    const existing = await db.user.findFirst({ where: { username } })
    if (existing) {
      console.error(`User "${username}" already exists (id ${existing.id}).`)
      process.exit(1)
    }

    const passwordHash = await hashPassword(password)
    const user = await db.user.create({ data: { username, passwordHash, isActive: true } })
    console.log(`Created admin user "${user.username}" (id ${user.id}).`)
  } finally {
    await db.$disconnect()
  }
}

main()
