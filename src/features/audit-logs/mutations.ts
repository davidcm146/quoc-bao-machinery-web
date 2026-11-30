import "server-only"

import type { Prisma } from "@/generated/prisma/client"
import type { Locale } from "@/types/i18n"

import type { AuditAction, AuditActorType, AuditEntityType } from "./schema"

/*
 * Writes for audit logs (Data Access Layer).
 * Server only: other features' mutations call recordAuditLog() inside their
 * transaction, so the change and its log row are saved together or not at all.
 * Never called from a form.
 *
 * `changes` convention (same for every entity):
 * - CREATE: { after: <whole entity> }
 * - UPDATE: { before, after } with only the fields that changed (diffForAudit)
 * - DELETE: { before: <whole entity> }
 */

export type AuditChanges = {
  before?: Prisma.InputJsonObject
  after?: Prisma.InputJsonObject
}

export type AuditLogEntry = {
  actorType: AuditActorType
  userId?: bigint | null
  entityType: AuditEntityType
  entityId?: bigint | null
  action: AuditAction
  locale?: Locale | null
  changes?: AuditChanges
  metadata?: Prisma.InputJsonObject
  ipAddress?: string | null
  userAgent?: string | null
}

export async function recordAuditLog(tx: Prisma.TransactionClient, entry: AuditLogEntry): Promise<void> {
  await tx.auditLog.create({
    data: {
      actorType: entry.actorType,
      userId: entry.userId ?? null,
      entityType: entry.entityType,
      entityId: entry.entityId ?? null,
      action: entry.action,
      locale: entry.locale ?? null,
      changes: entry.changes,
      metadata: entry.metadata,
      ipAddress: entry.ipAddress ?? null,
      userAgent: entry.userAgent ?? null,
    },
  })
}

/* ---- Helpers for building `changes` -------------------------------- */

const IGNORED_FIELDS = new Set(["updatedAt"])

export function toAuditJson(entity: object): Prisma.InputJsonObject {
  return JSON.parse(JSON.stringify(entity)) as Prisma.InputJsonObject
}

function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, item: unknown) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
      : item
  )
}

export function diffForAudit<T extends object>(before: T, after: T): AuditChanges | null {
  const changed = (Object.keys(after) as (keyof T & string)[]).filter(
    (key) => !IGNORED_FIELDS.has(key) && canonicalJson(before[key]) !== canonicalJson(after[key])
  )
  if (changed.length === 0) return null

  const pick = (entity: T) => Object.fromEntries(changed.map((key) => [key, entity[key]]))
  return { before: toAuditJson(pick(before)), after: toAuditJson(pick(after)) }
}
